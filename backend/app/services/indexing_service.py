from dataclasses import dataclass
import hashlib
import json
from typing import Any

from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models.scheme import Scheme
from app.models.scheme_embedding import SchemeEmbedding
from app.services.embedding_service import Param2EmbeddingService


@dataclass
class IndexingSummary:
    total_schemes: int = 0
    indexed: int = 0
    skipped_unchanged: int = 0
    failed: int = 0


def _flatten_structured_field(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, str):
        return value.strip()
    if isinstance(value, list):
        return "; ".join(str(item).strip() for item in value if str(item).strip())
    if isinstance(value, dict):
        return json.dumps(value, ensure_ascii=False, sort_keys=True)
    return str(value).strip()


def build_scheme_searchable_text(scheme: Scheme) -> str:
    """
    Construct searchable text from relevant scheme attributes only.
    Excludes internal database metadata (IDs, timestamps, internal slugs).
    """
    parts: list[str] = [f"Scheme: {scheme.name.strip()}"]

    if scheme.category and scheme.category.name:
        parts.append(f"Category: {scheme.category.name.strip()}")
    if scheme.state:
        parts.append(f"State: {scheme.state.strip()}")
    if scheme.description:
        parts.append(f"Description: {scheme.description.strip()}")

    beneficiaries = _flatten_structured_field(scheme.target_beneficiaries)
    if beneficiaries:
        parts.append(f"Target Beneficiaries: {beneficiaries}")

    eligibility = _flatten_structured_field(scheme.eligibility_criteria)
    if eligibility:
        parts.append(f"Eligibility Criteria: {eligibility}")

    benefits = _flatten_structured_field(scheme.benefits)
    if benefits:
        parts.append(f"Benefits: {benefits}")

    return "\n".join(parts)


def compute_content_hash(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


class SchemeIndexingService:
    """Controlled, idempotent pipeline for generating and storing scheme embeddings."""

    def __init__(
        self,
        db: Session,
        embedding_service: Param2EmbeddingService,
    ) -> None:
        self.db = db
        self.embedding_service = embedding_service

    def index_schemes(
        self,
        *,
        batch_size: int = 16,
        force: bool = False,
    ) -> IndexingSummary:
        if batch_size < 1:
            raise ValueError("batch_size must be at least 1.")

        schemes = list(
            self.db.scalars(
                select(Scheme)
                .options(joinedload(Scheme.category))
                .order_by(Scheme.id.asc())
            )
            .unique()
            .all()
        )

        summary = IndexingSummary(total_schemes=len(schemes))
        if not schemes:
            return summary

        model_id = self.embedding_service.model_identifier
        dimensions = self.embedding_service.expected_dimensions

        pending_items: list[tuple[Scheme, str, SchemeEmbedding | None]] = []

        for scheme in schemes:
            searchable_text = build_scheme_searchable_text(scheme)
            content_hash = compute_content_hash(searchable_text)

            existing = self.db.scalar(
                select(SchemeEmbedding).where(
                    SchemeEmbedding.scheme_id == scheme.id,
                    SchemeEmbedding.model_identifier == model_id,
                )
            )

            if (
                not force
                and existing is not None
                and existing.embedding is not None
                and existing.embedding_dimensions == dimensions
                and existing.content_hash == content_hash
            ):
                summary.skipped_unchanged += 1
                continue

            pending_items.append((scheme, searchable_text, existing))

        for start in range(0, len(pending_items), batch_size):
            chunk = pending_items[start : start + batch_size]
            texts = [item[1] for item in chunk]
            vectors = self.embedding_service.embed_batch(texts)

            for (scheme, searchable_text, existing), vector in zip(chunk, vectors):
                content_hash = compute_content_hash(searchable_text)
                if existing is None:
                    record = SchemeEmbedding(
                        scheme_id=scheme.id,
                        embedding=vector,
                        model_identifier=model_id,
                        embedding_dimensions=dimensions,
                        content_hash=content_hash,
                    )
                    self.db.add(record)
                else:
                    existing.embedding = vector
                    existing.embedding_dimensions = dimensions
                    existing.content_hash = content_hash

                summary.indexed += 1

            self.db.flush()

        self.db.commit()
        return summary
