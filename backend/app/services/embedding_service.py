import math
from typing import Any

import httpx

from app.core.config import Settings, get_settings

PARAM2_SUPPORTED_DIMENSIONS = (256, 512, 1024, 2048)


class EmbeddingError(Exception):
    """Base exception for Param 2 embedding failures."""


class EmbeddingConfigurationError(EmbeddingError):
    """Raised when required Param 2 credentials or endpoint config are missing."""


class EmbeddingValidationError(EmbeddingError):
    """Raised when input text is invalid or empty."""


class EmbeddingAuthenticationError(EmbeddingError):
    """Raised when the Param 2 provider rejects authentication credentials."""


class EmbeddingRateLimitError(EmbeddingError):
    """Raised when the Param 2 provider rate limits the request."""


class EmbeddingTimeoutError(EmbeddingError):
    """Raised when the Param 2 provider request times out."""


class EmbeddingDimensionError(EmbeddingError):
    """Raised when returned embedding dimensions do not match configuration."""


class EmbeddingProviderError(EmbeddingError):
    """Raised on upstream HTTP or malformed payload errors."""


class Param2EmbeddingService:
    """
    Client for BharatGen Param 2 Embedding API (OpenAI-compatible /v1/embeddings).

    Supports Param2-Embedding-1.4B native 2048-d vectors and Matryoshka truncation
    (1024, 512, 256) via the configured `PARAM_EMBEDDING_DIMENSIONS`.
    """

    def __init__(
        self,
        settings: Settings | None = None,
        http_client: httpx.Client | None = None,
    ) -> None:
        self._settings = settings or get_settings()
        self._http_client = http_client

    @property
    def model_identifier(self) -> str:
        return self._settings.PARAM_MODEL.strip()

    @property
    def expected_dimensions(self) -> int:
        return self._settings.PARAM_EMBEDDING_DIMENSIONS

    def _resolve_endpoint(self) -> str:
        raw_url = self._settings.PARAM_API_URL.strip().rstrip("/")
        if not raw_url:
            raise EmbeddingConfigurationError(
                "PARAM_API_URL is not configured for Param 2 Embedding API."
            )
        if raw_url.endswith("/embeddings"):
            return raw_url
        if raw_url.endswith("/v1"):
            return f"{raw_url}/embeddings"
        return f"{raw_url}/v1/embeddings"

    def _validate_configuration(self) -> str:
        endpoint = self._resolve_endpoint()
        if not self._settings.PARAM_API_KEY.strip():
            raise EmbeddingConfigurationError(
                "PARAM_API_KEY is not configured for Param 2 Embedding API."
            )
        if not self.model_identifier:
            raise EmbeddingConfigurationError(
                "PARAM_MODEL is not configured for Param 2 Embedding API."
            )
        return endpoint

    def embed_text(self, text: str, *, instruction: str | None = None) -> list[float]:
        """Generate a single embedding vector for normalized input text."""
        vectors = self.embed_batch([text], instruction=instruction)
        return vectors[0]

    def embed_batch(
        self,
        texts: list[str],
        *,
        instruction: str | None = None,
    ) -> list[list[float]]:
        """Generate embedding vectors for a non-empty batch of texts."""
        if not texts:
            raise EmbeddingValidationError("At least one input text is required.")

        cleaned_texts: list[str] = []
        for item in texts:
            normalized = item.strip()
            if not normalized:
                raise EmbeddingValidationError("Input text must not be blank.")
            cleaned_texts.append(normalized)

        endpoint = self._validate_configuration()

        payload: dict[str, Any] = {
            "model": self.model_identifier,
            "input": cleaned_texts if len(cleaned_texts) > 1 else cleaned_texts[0],
            "dimensions": self.expected_dimensions,
        }
        if instruction:
            payload["instruction"] = instruction

        headers = {
            "Authorization": f"Bearer {self._settings.PARAM_API_KEY.strip()}",
            "Content-Type": "application/json",
        }

        try:
            if self._http_client is not None:
                response = self._http_client.post(
                    endpoint,
                    json=payload,
                    headers=headers,
                    timeout=self._settings.PARAM_TIMEOUT_SECONDS,
                )
            else:
                with httpx.Client(timeout=self._settings.PARAM_TIMEOUT_SECONDS) as client:
                    response = client.post(endpoint, json=payload, headers=headers)
        except httpx.TimeoutException as exc:
            raise EmbeddingTimeoutError(
                "Param 2 Embedding API request timed out."
            ) from exc
        except httpx.HTTPError as exc:
            raise EmbeddingProviderError(
                "Unable to reach Param 2 Embedding API."
            ) from exc

        if response.status_code in (401, 403):
            raise EmbeddingAuthenticationError(
                "Param 2 Embedding API authentication failed."
            )
        if response.status_code == 429:
            raise EmbeddingRateLimitError(
                "Param 2 Embedding API rate limit exceeded."
            )
        if response.status_code >= 400:
            raise EmbeddingProviderError(
                f"Param 2 Embedding API returned HTTP {response.status_code}."
            )

        try:
            body = response.json()
        except ValueError as exc:
            raise EmbeddingProviderError(
                "Param 2 Embedding API returned invalid JSON."
            ) from exc

        return self._parse_and_validate_embeddings(body, expected_count=len(cleaned_texts))

    def _parse_and_validate_embeddings(
        self,
        body: Any,
        *,
        expected_count: int,
    ) -> list[list[float]]:
        if not isinstance(body, dict) or not isinstance(body.get("data"), list):
            raise EmbeddingProviderError(
                "Param 2 Embedding API response is missing the 'data' list."
            )

        data_items = body["data"]
        if len(data_items) != expected_count:
            raise EmbeddingProviderError(
                f"Expected {expected_count} embeddings, received {len(data_items)}."
            )

        sorted_items = sorted(
            data_items,
            key=lambda item: item.get("index", 0) if isinstance(item, dict) else 0,
        )

        vectors: list[list[float]] = []
        for item in sorted_items:
            if not isinstance(item, dict) or not isinstance(item.get("embedding"), list):
                raise EmbeddingProviderError(
                    "Malformed embedding item in Param 2 API response."
                )

            raw_vector = item["embedding"]
            if len(raw_vector) != self.expected_dimensions:
                raise EmbeddingDimensionError(
                    f"Expected {self.expected_dimensions} dimensions, received {len(raw_vector)}."
                )

            vector: list[float] = []
            for value in raw_vector:
                if not isinstance(value, (int, float)) or isinstance(value, bool):
                    raise EmbeddingProviderError(
                        "Embedding vector contains non-numeric values."
                    )
                float_val = float(value)
                if not math.isfinite(float_val):
                    raise EmbeddingProviderError(
                        "Embedding vector contains non-finite values."
                    )
                vector.append(float_val)

            vectors.append(vector)

        return vectors
