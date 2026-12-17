import json
import math

from fastapi.testclient import TestClient
import httpx
import pytest
from sqlalchemy.orm import Session

from app.api.v1.search import get_embedding_service
from app.core.config import Settings
from app.main import app as fastapi_app
from app.models.category import Category
from app.models.scheme import Scheme
from app.models.scheme_embedding import SchemeEmbedding
from app.services.embedding_service import (
    EmbeddingAuthenticationError,
    EmbeddingConfigurationError,
    EmbeddingDimensionError,
    EmbeddingRateLimitError,
    EmbeddingTimeoutError,
    EmbeddingValidationError,
    Param2EmbeddingService,
)
from app.services.indexing_service import SchemeIndexingService


def _unit_vec(dims: int, active_index: int, secondary_index: int | None = None) -> list[float]:
    vec = [0.0] * dims
    vec[active_index] = 1.0
    if secondary_index is not None:
        vec[secondary_index] = 0.5
    norm = math.sqrt(sum(v * v for v in vec))
    return [v / norm for v in vec]


def _make_test_settings(**overrides: object) -> Settings:
    defaults: dict[str, object] = {
        "PARAM_API_KEY": "test-only-key",
        "PARAM_API_URL": "https://param2.example.invalid",
        "PARAM_MODEL": "bharatgenai/Param2-Embedding-1.4B",
        "PARAM_EMBEDDING_DIMENSIONS": 8,
        "PARAM_TIMEOUT_SECONDS": 5.0,
    }
    defaults.update(overrides)
    return Settings(**defaults)


def _make_deterministic_embedding_service(dims: int = 8) -> Param2EmbeddingService:
    def handler(request: httpx.Request) -> httpx.Response:
        assert request.url.path.endswith("/v1/embeddings")
        assert request.headers.get("Authorization") == "Bearer test-only-key"
        payload = json.loads(request.content.decode("utf-8"))
        raw_input = payload["input"]
        texts = [raw_input] if isinstance(raw_input, str) else list(raw_input)

        data = []
        for idx, text in enumerate(texts):
            lowered = text.lower()
            if "kisan" in lowered or "farmer" in lowered or "किसानों" in text or "शेतकऱ्यांसाठी" in text:
                vec = _unit_vec(dims, 0)
            elif "health" in lowered or "ayushman" in lowered or "hospital" in lowered:
                vec = _unit_vec(dims, 1)
            elif "mudra" in lowered or "loan" in lowered or "ऋण" in text:
                vec = _unit_vec(dims, 2)
            elif "scholarship" in lowered or "शिष्यवृत्ती" in text:
                vec = _unit_vec(dims, 3)
            else:
                vec = _unit_vec(dims, 4)
            data.append({"index": idx, "embedding": vec})

        return httpx.Response(200, json={"data": data, "model": payload["model"]})

    mock_client = httpx.Client(transport=httpx.MockTransport(handler))
    return Param2EmbeddingService(
        settings=_make_test_settings(PARAM_EMBEDDING_DIMENSIONS=dims),
        http_client=mock_client,
    )


def test_embedding_service_validates_config_and_errors() -> None:
    unconfigured = Param2EmbeddingService(
        settings=_make_test_settings(PARAM_API_KEY="", PARAM_API_URL="", PARAM_MODEL="")
    )
    with pytest.raises(EmbeddingConfigurationError):
        unconfigured.embed_text("किसानों के लिए आर्थिक सहायता")

    svc = _make_deterministic_embedding_service(dims=8)
    with pytest.raises(EmbeddingValidationError):
        svc.embed_text("   ")

    # 401 authentication error
    auth_client = httpx.Client(
        transport=httpx.MockTransport(lambda _req: httpx.Response(401, json={"error": "unauthorized"}))
    )
    auth_svc = Param2EmbeddingService(settings=_make_test_settings(), http_client=auth_client)
    with pytest.raises(EmbeddingAuthenticationError):
        auth_svc.embed_text("test query")

    # 429 rate limit
    rate_client = httpx.Client(
        transport=httpx.MockTransport(lambda _req: httpx.Response(429, json={"error": "rate_limit"}))
    )
    rate_svc = Param2EmbeddingService(settings=_make_test_settings(), http_client=rate_client)
    with pytest.raises(EmbeddingRateLimitError):
        rate_svc.embed_text("test query")

    # Timeout
    def timeout_handler(_req: httpx.Request) -> httpx.Response:
        raise httpx.ReadTimeout("timed out")

    timeout_client = httpx.Client(transport=httpx.MockTransport(timeout_handler))
    timeout_svc = Param2EmbeddingService(settings=_make_test_settings(), http_client=timeout_client)
    with pytest.raises(EmbeddingTimeoutError):
        timeout_svc.embed_text("test query")

    # Dimension mismatch
    mismatch_client = httpx.Client(
        transport=httpx.MockTransport(
            lambda _req: httpx.Response(200, json={"data": [{"index": 0, "embedding": [0.1, 0.2]}]})
        )
    )
    mismatch_svc = Param2EmbeddingService(
        settings=_make_test_settings(PARAM_EMBEDDING_DIMENSIONS=8),
        http_client=mismatch_client,
    )
    with pytest.raises(EmbeddingDimensionError):
        mismatch_svc.embed_text("test query")


def test_idempotent_scheme_indexing_and_reindexing(db_session: Session) -> None:
    cat = Category(name="Agriculture", slug="agriculture")
    db_session.add(cat)
    db_session.flush()

    scheme = Scheme(
        name="PM-KISAN Fixture",
        slug="pm-kisan-fixture",
        description="Income support for landholding farmer families.",
        category_id=cat.id,
        benefits=["Rs. 6000 per year"],
        state="Central",
    )
    db_session.add(scheme)
    db_session.commit()

    svc = _make_deterministic_embedding_service(dims=8)
    indexer = SchemeIndexingService(db_session, svc)

    first = indexer.index_schemes(batch_size=4)
    assert first.total_schemes == 1
    assert first.indexed == 1
    assert first.skipped_unchanged == 0

    second = indexer.index_schemes(batch_size=4)
    assert second.indexed == 0
    assert second.skipped_unchanged == 1
    assert db_session.query(SchemeEmbedding).count() == 1

    # Update scheme content -> triggers re-indexing without duplicate rows
    scheme.description = "Updated income support for farmer families."
    db_session.commit()

    third = indexer.index_schemes(batch_size=4)
    assert third.indexed == 1
    assert third.skipped_unchanged == 0
    assert db_session.query(SchemeEmbedding).count() == 1


def test_multilingual_semantic_search_ranking_and_limits(
    client: TestClient, db_session: Session
) -> None:
    cat_agri = Category(name="Agriculture", slug="agriculture")
    cat_health = Category(name="Health", slug="health")
    cat_biz = Category(name="Business", slug="business")
    db_session.add_all([cat_agri, cat_health, cat_biz])
    db_session.flush()

    s1 = Scheme(
        name="PM-KISAN Fixture",
        slug="pm-kisan-fixture",
        description="Financial support for farmer families.",
        category_id=cat_agri.id,
        state="Central",
        official_url="https://www.myscheme.gov.in/schemes/pm-kisan",
    )
    s2 = Scheme(
        name="AB-PMJAY Fixture",
        slug="ab-pmjay-fixture",
        description="Cashless hospital health insurance.",
        category_id=cat_health.id,
        state="Central",
        official_url="https://www.myscheme.gov.in/schemes/ab-pmjay",
    )
    s3 = Scheme(
        name="PMMY Fixture",
        slug="pmmy-fixture",
        description="Collateral-free micro-credit loan for small businesses.",
        category_id=cat_biz.id,
        state="Central",
        official_url="https://www.myscheme.gov.in/schemes/pmmy",
    )
    db_session.add_all([s1, s2, s3])
    db_session.commit()

    svc = _make_deterministic_embedding_service(dims=8)
    SchemeIndexingService(db_session, svc).index_schemes()

    fastapi_app.dependency_overrides[get_embedding_service] = lambda: svc
    try:
        # Hindi query -> PM-KISAN ranks first
        hi_res = client.post(
            "/api/v1/search",
            json={"query": "किसानों के लिए आर्थिक सहायता", "language": "hi", "limit": 2},
        )
        assert hi_res.status_code == 200
        hi_body = hi_res.json()
        assert len(hi_body["results"]) == 2
        assert hi_body["results"][0]["slug"] == "pm-kisan-fixture"
        assert hi_body["results"][0]["similarity_score"] == pytest.approx(1.0, abs=1e-5)
        assert len(hi_body["disclaimer"].strip()) > 0

        # Marathi query -> PM-KISAN ranks first
        mr_res = client.post(
            "/api/v1/search",
            json={"query": "शेतकऱ्यांसाठी वार्षिक आर्थिक मदत", "language": "mr", "limit": 3},
        )
        assert mr_res.status_code == 200
        assert mr_res.json()["results"][0]["slug"] == "pm-kisan-fixture"

        # English query -> AB-PMJAY ranks first
        en_res = client.post(
            "/api/v1/search",
            json={"query": "hospital health insurance", "language": "en", "limit": 3},
        )
        assert en_res.status_code == 200
        assert en_res.json()["results"][0]["slug"] == "ab-pmjay-fixture"
        assert "not scheme eligibility" in en_res.json()["disclaimer"].lower()
    finally:
        fastapi_app.dependency_overrides.pop(get_embedding_service, None)


def test_search_empty_results_invalid_requests_and_api_failures(
    client: TestClient, db_session: Session
) -> None:
    svc = _make_deterministic_embedding_service(dims=8)
    fastapi_app.dependency_overrides[get_embedding_service] = lambda: svc
    try:
        # Empty DB returns empty results
        empty_res = client.post(
            "/api/v1/search",
            json={"query": "मला विद्यार्थ्यांसाठी शिष्यवृत्ती हवी आहे", "language": "mr"},
        )
        assert empty_res.status_code == 200
        assert empty_res.json()["results"] == []

        # Blank query -> 422
        assert client.post("/api/v1/search", json={"query": "   "}).status_code == 422

        # Unsupported language -> 422
        assert (
            client.post("/api/v1/search", json={"query": "test", "language": "xx"}).status_code
            == 422
        )

        # Invalid limit -> 422
        assert (
            client.post("/api/v1/search", json={"query": "test", "limit": 100}).status_code
            == 422
        )
    finally:
        fastapi_app.dependency_overrides.pop(get_embedding_service, None)

    # Missing credentials -> 503 without exposing secrets
    unconfigured = Param2EmbeddingService(
        settings=_make_test_settings(PARAM_API_KEY="", PARAM_API_URL="", PARAM_MODEL="")
    )
    fastapi_app.dependency_overrides[get_embedding_service] = lambda: unconfigured
    try:
        fail_res = client.post("/api/v1/search", json={"query": "farmer support"})
        assert fail_res.status_code == 503
        assert "unavailable" in fail_res.json()["detail"].lower()
    finally:
        fastapi_app.dependency_overrides.pop(get_embedding_service, None)


def test_openapi_includes_search_endpoint(client: TestClient) -> None:
    res = client.get("/openapi.json")
    assert res.status_code == 200
    assert "/api/v1/search" in res.json()["paths"]
