from datetime import datetime, timezone

from fastapi.testclient import TestClient
import pytest
from sqlalchemy.exc import OperationalError, IntegrityError
from sqlalchemy.orm import Session

from app.db.session import check_database_connection, get_db
from app.main import app
from app.models.category import Category
from app.models.data_source import DataSource
from app.models.government_update import GovernmentUpdate
from app.models.scheme import Scheme
from app.models.scheme_embedding import SchemeEmbedding
from app.schemas.ingestion import OfficialDatasetImport
from app.services.ingestion_service import IngestionService


def test_postgres_connectivity() -> None:
    assert check_database_connection() is True


def test_empty_database_responses(client: TestClient) -> None:
    schemes_res = client.get("/api/v1/schemes")
    assert schemes_res.status_code == 200
    assert schemes_res.json() == {
        "items": [],
        "total": 0,
        "page": 1,
        "page_size": 20,
        "total_pages": 0,
    }

    categories_res = client.get("/api/v1/categories")
    assert categories_res.status_code == 200
    assert categories_res.json() == {"items": [], "total": 0}

    updates_res = client.get("/api/v1/updates")
    assert updates_res.status_code == 200
    assert updates_res.json() == {
        "items": [],
        "total": 0,
        "page": 1,
        "page_size": 20,
        "total_pages": 0,
    }


def test_models_and_embedding_constraints(db_session: Session) -> None:
    source = DataSource(
        source_name="Official Portal Test",
        source_url="https://www.myscheme.gov.in/",
        source_type="official_portal",
    )
    category = Category(
        name="Test Category",
        slug="test-category",
        description="Test category description",
    )
    db_session.add_all([source, category])
    db_session.flush()

    scheme = Scheme(
        name="Test Fixture Scheme",
        slug="test-fixture-scheme",
        description="Fixture scheme for testing ORM relationships.",
        category_id=category.id,
        source_id=source.id,
        target_beneficiaries=["Group A", "Group B"],
        eligibility_criteria=["Rule 1"],
        benefits=["Benefit 1"],
        application_process=["Step 1"],
        required_documents=["Document 1"],
        state="Central",
        official_url="https://www.myscheme.gov.in/schemes/test-fixture",
        last_verified_at=datetime(2026, 12, 17, tzinfo=timezone.utc),
    )
    db_session.add(scheme)
    db_session.flush()

    embedding = SchemeEmbedding(
        scheme_id=scheme.id,
        embedding=[0.1, 0.2, 0.3],
        model_identifier="param-2-test",
        embedding_dimensions=3,
    )
    db_session.add(embedding)
    db_session.commit()

    assert scheme.category is not None
    assert scheme.category.slug == "test-category"
    assert scheme.data_source is not None
    assert len(scheme.embeddings) == 1
    assert scheme.embeddings[0].embedding_dimensions == 3

    invalid_embedding = SchemeEmbedding(
        scheme_id=scheme.id,
        embedding=[0.4, 0.5],
        model_identifier="param-2-invalid",
        embedding_dimensions=0,
    )
    db_session.add(invalid_embedding)
    with pytest.raises(IntegrityError):
        db_session.commit()
    db_session.rollback()


def test_schemes_listing_pagination_filtering_and_detail(
    client: TestClient, db_session: Session
) -> None:
    cat_edu = Category(name="Education", slug="education")
    cat_agri = Category(name="Agriculture", slug="agriculture")
    src = DataSource(
        source_name="myScheme",
        source_url="https://www.myscheme.gov.in/",
        source_type="official_portal",
    )
    db_session.add_all([cat_edu, cat_agri, src])
    db_session.flush()

    for idx in range(1, 6):
        db_session.add(
            Scheme(
                name=f"Fixture Scheme {idx}",
                slug=f"fixture-scheme-{idx}",
                description=f"Description {idx}",
                category_id=cat_edu.id if idx <= 3 else cat_agri.id,
                source_id=src.id,
                state="Central" if idx % 2 == 1 else "Maharashtra",
                official_url=f"https://www.myscheme.gov.in/schemes/{idx}",
                target_beneficiaries=["Citizens"],
                required_documents=["ID Proof"],
            )
        )
    db_session.commit()

    page1 = client.get("/api/v1/schemes?page=1&page_size=2")
    assert page1.status_code == 200
    body1 = page1.json()
    assert body1["total"] == 5
    assert body1["total_pages"] == 3
    assert len(body1["items"]) == 2
    assert body1["items"][0]["name"] == "Fixture Scheme 1"

    page3 = client.get("/api/v1/schemes?page=3&page_size=2")
    assert page3.status_code == 200
    assert len(page3.json()["items"]) == 1

    filtered = client.get("/api/v1/schemes?category_slug=agriculture&state=maharashtra")
    assert filtered.status_code == 200
    assert filtered.json()["total"] == 1
    assert filtered.json()["items"][0]["slug"] == "fixture-scheme-4"

    detail = client.get(f"/api/v1/schemes/{body1['items'][0]['id']}")
    assert detail.status_code == 200
    detail_json = detail.json()
    assert detail_json["slug"] == "fixture-scheme-1"
    assert detail_json["data_source"]["source_name"] == "myScheme"
    assert detail_json["required_documents"] == ["ID Proof"]


def test_scheme_detail_not_found_and_invalid_id(client: TestClient) -> None:
    missing = client.get("/api/v1/schemes/99999")
    assert missing.status_code == 404
    assert missing.json() == {"detail": "Scheme not found."}

    invalid = client.get("/api/v1/schemes/0")
    assert invalid.status_code == 422

    non_int = client.get("/api/v1/schemes/abc")
    assert non_int.status_code == 422


def test_categories_endpoint(client: TestClient, db_session: Session) -> None:
    db_session.add_all(
        [
            Category(name="Healthcare", slug="healthcare"),
            Category(name="Education", slug="education"),
        ]
    )
    db_session.commit()

    res = client.get("/api/v1/categories")
    assert res.status_code == 200
    data = res.json()
    assert data["total"] == 2
    assert [item["slug"] for item in data["items"]] == ["education", "healthcare"]


def test_verified_updates_only_and_pagination(
    client: TestClient, db_session: Session
) -> None:
    now = datetime(2026, 12, 17, 12, 0, tzinfo=timezone.utc)
    db_session.add_all(
        [
            GovernmentUpdate(
                title="Verified Update 1",
                description="Verified content 1",
                source_url="https://pib.gov.in/PressReleasePage.aspx?PRID=1",
                published_at=now,
                verified_at=now,
            ),
            GovernmentUpdate(
                title="Verified Update 2",
                description="Verified content 2",
                source_url="https://pib.gov.in/PressReleasePage.aspx?PRID=2",
                published_at=now,
                verified_at=now,
            ),
            GovernmentUpdate(
                title="Unverified Announcement",
                description="Must not be returned",
                source_url="https://pib.gov.in/PressReleasePage.aspx?PRID=3",
                published_at=now,
                verified_at=None,
            ),
        ]
    )
    db_session.commit()

    res = client.get("/api/v1/updates?page=1&page_size=1")
    assert res.status_code == 200
    body = res.json()
    assert body["total"] == 2
    assert body["total_pages"] == 2
    assert len(body["items"]) == 1
    assert body["items"][0]["verified_at"] is not None


def test_pagination_limits_validation(client: TestClient) -> None:
    assert client.get("/api/v1/schemes?page=0").status_code == 422
    assert client.get("/api/v1/schemes?page_size=101").status_code == 422
    assert client.get("/api/v1/updates?page_size=0").status_code == 422


def test_idempotent_ingestion_and_domain_validation(db_session: Session) -> None:
    payload = OfficialDatasetImport.model_validate(
        {
            "data_sources": [
                {
                    "source_name": "myScheme Portal",
                    "source_url": "https://www.myscheme.gov.in/",
                    "source_type": "official_portal",
                }
            ],
            "categories": [
                {
                    "name": "Education",
                    "slug": "education",
                }
            ],
            "schemes": [
                {
                    "name": "Ingestion Test Scheme",
                    "slug": "ingestion-test-scheme",
                    "category_slug": "education",
                    "source_url": "https://www.myscheme.gov.in/",
                    "official_url": "https://www.myscheme.gov.in/schemes/example",
                }
            ],
        }
    )

    service = IngestionService(db_session)
    first = service.ingest_dataset(payload)
    second = service.ingest_dataset(payload)

    assert first.schemes_upserted == 1
    assert second.schemes_upserted == 1
    assert db_session.query(Scheme).count() == 1

    with pytest.raises(ValueError):
        OfficialDatasetImport.model_validate(
            {
                "schemes": [
                    {
                        "name": "Unofficial Site Scheme",
                        "official_url": "https://unofficial-blog.example.com/scheme",
                    }
                ]
            }
        )


def test_database_error_returns_503_without_leaking_credentials() -> None:
    def broken_db():
        raise OperationalError("SELECT 1", {}, Exception("postgresql://postgres:secret@host/db"))

    app.dependency_overrides[get_db] = broken_db
    try:
        with TestClient(app, raise_server_exceptions=False) as err_client:
            res = err_client.get("/api/v1/schemes")
            assert res.status_code == 503
            assert res.json() == {"detail": "Database service temporarily unavailable."}
            assert "secret" not in res.text
    finally:
        app.dependency_overrides.clear()


def test_openapi_schema_includes_phase2_endpoints(client: TestClient) -> None:
    res = client.get("/openapi.json")
    assert res.status_code == 200
    paths = res.json()["paths"]
    assert "/api/v1/health" in paths
    assert "/api/v1/schemes" in paths
    assert "/api/v1/schemes/{scheme_id}" in paths
    assert "/api/v1/categories" in paths
    assert "/api/v1/updates" in paths
