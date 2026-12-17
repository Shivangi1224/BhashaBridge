from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.schemas.data_source import DataSourceResponse


class GovernmentUpdateResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str | None = None
    source_url: str
    scheme_id: int | None = None
    published_at: datetime | None = None
    verified_at: datetime | None = None
    created_at: datetime
    data_source: DataSourceResponse | None = None
