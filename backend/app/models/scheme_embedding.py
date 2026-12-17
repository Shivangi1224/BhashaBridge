from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    UniqueConstraint,
    func,
)
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.scheme import Scheme


class SchemeEmbedding(Base):
    """
    Stores embedding vectors and model metadata per scheme.

    Uses PostgreSQL DOUBLE PRECISION[] without a hardcoded dimension so the
    schema supports whatever Param 2 embedding dimension is selected in Phase 3
    and can be cast directly to pgvector once the extension is enabled.
    """

    __tablename__ = "scheme_embeddings"
    __table_args__ = (
        UniqueConstraint(
            "scheme_id",
            "model_identifier",
            name="uq_scheme_embeddings_scheme_model",
        ),
        CheckConstraint(
            "embedding_dimensions > 0",
            name="ck_scheme_embeddings_dimensions_positive",
        ),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    scheme_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("schemes.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    embedding: Mapped[list[float] | None] = mapped_column(
        ARRAY(Float(precision=53)),
        nullable=True,
    )
    model_identifier: Mapped[str] = mapped_column(String(150), nullable=False, index=True)
    embedding_dimensions: Mapped[int] = mapped_column(Integer, nullable=False)
    content_hash: Mapped[str | None] = mapped_column(String(64), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    scheme: Mapped["Scheme"] = relationship(
        "Scheme",
        back_populates="embeddings",
    )
