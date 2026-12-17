from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.government_update import GovernmentUpdate
    from app.models.scheme import Scheme


class DataSource(Base):
    """Official government portal or dataset source metadata."""

    __tablename__ = "data_sources"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    source_name: Mapped[str] = mapped_column(String(200), nullable=False, unique=True)
    source_url: Mapped[str] = mapped_column(String(500), nullable=False, unique=True)
    source_type: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    last_checked_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    schemes: Mapped[list["Scheme"]] = relationship(
        "Scheme",
        back_populates="data_source",
    )
    updates: Mapped[list["GovernmentUpdate"]] = relationship(
        "GovernmentUpdate",
        back_populates="data_source",
    )
