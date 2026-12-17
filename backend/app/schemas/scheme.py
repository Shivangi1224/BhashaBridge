from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict

from app.schemas.category import CategoryResponse
from app.schemas.data_source import DataSourceResponse


class SchemeSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    slug: str
    description: str | None = None
    state: str | None = None
    official_url: str | None = None
    last_verified_at: datetime | None = None
    category: CategoryResponse | None = None


class SchemeDetail(SchemeSummary):
    target_beneficiaries: list[str] | None = None
    eligibility_criteria: dict[str, Any] | list[str] | None = None
    benefits: dict[str, Any] | list[str] | None = None
    application_process: dict[str, Any] | list[str] | None = None
    required_documents: list[str] | None = None
    data_source: DataSourceResponse | None = None
    created_at: datetime
    updated_at: datetime
