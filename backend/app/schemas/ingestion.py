from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field, HttpUrl, field_validator

ALLOWED_OFFICIAL_DOMAINS = (".gov.in", ".nic.in", ".org.in")


def _validate_official_gov_url(value: HttpUrl | None) -> HttpUrl | None:
    if value is None:
        return None
    host = (value.host or "").lower()
    if not any(host == d.lstrip(".") or host.endswith(d) for d in ALLOWED_OFFICIAL_DOMAINS):
        raise ValueError(
            "Official URL must belong to a verified Indian government domain (.gov.in, .nic.in, or .org.in)."
        )
    return value


class CategoryImportItem(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(..., min_length=1, max_length=150)
    slug: str | None = Field(default=None, min_length=1, max_length=160)
    description: str | None = None


class DataSourceImportItem(BaseModel):
    model_config = ConfigDict(extra="forbid")

    source_name: str = Field(..., min_length=1, max_length=200)
    source_url: HttpUrl
    source_type: str = Field(..., min_length=1, max_length=100)
    last_checked_at: datetime | None = None

    @field_validator("source_url")
    @classmethod
    def check_official_source_url(cls, value: HttpUrl) -> HttpUrl:
        validated = _validate_official_gov_url(value)
        assert validated is not None
        return validated


class SchemeImportItem(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(..., min_length=1, max_length=300)
    slug: str | None = Field(default=None, min_length=1, max_length=320)
    description: str | None = None
    category_slug: str | None = Field(default=None, max_length=160)
    target_beneficiaries: list[str] | None = None
    eligibility_criteria: dict[str, Any] | list[str] | None = None
    benefits: dict[str, Any] | list[str] | None = None
    application_process: dict[str, Any] | list[str] | None = None
    required_documents: list[str] | None = None
    state: str | None = Field(default=None, max_length=120)
    official_url: HttpUrl | None = None
    source_url: HttpUrl | None = None
    last_verified_at: datetime | None = None

    @field_validator("official_url", "source_url")
    @classmethod
    def check_official_urls(cls, value: HttpUrl | None) -> HttpUrl | None:
        return _validate_official_gov_url(value)


class GovernmentUpdateImportItem(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: str = Field(..., min_length=1, max_length=400)
    description: str | None = None
    source_url: HttpUrl
    data_source_url: HttpUrl | None = None
    scheme_slug: str | None = Field(default=None, max_length=320)
    published_at: datetime | None = None
    verified_at: datetime | None = None

    @field_validator("source_url", "data_source_url")
    @classmethod
    def check_official_urls(cls, value: HttpUrl | None) -> HttpUrl | None:
        return _validate_official_gov_url(value)


class OfficialDatasetImport(BaseModel):
    model_config = ConfigDict(extra="forbid")

    data_sources: list[DataSourceImportItem] = Field(default_factory=list)
    categories: list[CategoryImportItem] = Field(default_factory=list)
    schemes: list[SchemeImportItem] = Field(default_factory=list)
    government_updates: list[GovernmentUpdateImportItem] = Field(default_factory=list)
