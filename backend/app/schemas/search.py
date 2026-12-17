from datetime import datetime

from pydantic import BaseModel, Field, field_validator

SUPPORTED_LANGUAGES: dict[str, str] = {
    "en": "English",
    "hi": "Hindi",
    "mr": "Marathi",
    "as": "Assamese",
    "bn": "Bengali",
    "brx": "Bodo",
    "doi": "Dogri",
    "gu": "Gujarati",
    "kn": "Kannada",
    "ks": "Kashmiri",
    "kok": "Konkani",
    "mai": "Maithili",
    "ml": "Malayalam",
    "mni": "Manipuri",
    "ne": "Nepali",
    "or": "Odia",
    "pa": "Punjabi",
    "sa": "Sanskrit",
    "sat": "Santali",
    "sd": "Sindhi",
    "ta": "Tamil",
    "te": "Telugu",
    "ur": "Urdu",
}

SEMANTIC_SEARCH_DISCLAIMER = (
    "Semantic similarity reflects conceptual relevance, not scheme eligibility. "
    "Always verify official eligibility criteria before applying."
)


class SearchRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=1000)
    language: str | None = Field(default=None, max_length=10)
    limit: int = Field(default=10, ge=1, le=50)

    @field_validator("query")
    @classmethod
    def validate_non_blank_query(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Search query must not be empty or whitespace.")
        return cleaned

    @field_validator("language")
    @classmethod
    def validate_supported_language(cls, value: str | None) -> str | None:
        if value is None:
            return None
        normalized = value.strip().lower()
        if not normalized:
            return None
        if normalized not in SUPPORTED_LANGUAGES:
            raise ValueError(
                f"Unsupported language code '{value}'. Supported codes: {', '.join(sorted(SUPPORTED_LANGUAGES))}."
            )
        return normalized


class SearchResultItem(BaseModel):
    scheme_id: int
    name: str
    slug: str
    description: str | None = None
    category: str | None = None
    state: str | None = None
    similarity_score: float
    official_url: str | None = None
    last_verified_at: datetime | None = None


class SearchResponse(BaseModel):
    query: str
    language: str | None = None
    disclaimer: str = SEMANTIC_SEARCH_DISCLAIMER
    results: list[SearchResultItem]
