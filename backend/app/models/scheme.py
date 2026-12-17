from datetime import datetime
from typing import TYPE_CHECKING, Any

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.category import Category
    from app.models.data_source import DataSource
    from app.models.government_update import GovernmentUpdate
    from app.models.scheme_embedding import SchemeEmbedding


class Scheme(Base):
    """Normalized representation of an Indian government welfare scheme."""

    __tablename__ = "schemes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(300), nullable=False, index=True)
    slug: Mapped[str] = mapped_column(String(320), nullable=False, unique=True, index=True)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)

    category_id: Mapped[int | None] = mapped_column(
        Integer,
        ForeignKey("categories.id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )

    # Structured fields stored as JSONB instead of flat comma-separated text
    target_beneficiaries: Mapped[list[str] | None] = mapped_column(JSONB, nullable=True)
    eligibility_criteria: Mapped[dict[str, Any] | list[str] | None] = mapped_column(
        JSONB,
        nullable=True,
    )
    benefits: Mapped[dict[str, Any] | list[str] | None] = mapped_column(
        JSONB,
        nullable=True,
    )
    application_process: Mapped[dict[str, Any] | list[str] | None] = mapped_column(
        JSONB,
        nullable=True,
    )
    required_documents: Mapped[list[str] | None] = mapped_column(JSONB, nullable=True)

    state: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)
    official_url: Mapped[str | None] = mapped_column(String(500), nullable=True)

    source_id: Mapped[int | None] = mapped_column(
        Integer,
        ForeignKey("data_sources.id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )

    last_verified_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
        index=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    category: Mapped["Category | None"] = relationship(
        "Category",
        back_populates="schemes",
    )
    data_source: Mapped["DataSource | None"] = relationship(
        "DataSource",
        back_populates="schemes",
    )
    embeddings: Mapped[list["SchemeEmbedding"]] = relationship(
        "SchemeEmbedding",
        back_populates="scheme",
        cascade="all, delete-orphan",
    )
    updates: Mapped[list["GovernmentUpdate"]] = relationship(
        "GovernmentUpdate",
        back_populates="scheme",
    )
