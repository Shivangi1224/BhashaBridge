from dataclasses import dataclass
from datetime import datetime
import logging
import math

from sqlalchemy import select, text
from sqlalchemy.orm import Session, joinedload

from app.models.scheme import Scheme
from app.models.scheme_embedding import SchemeEmbedding
from app.services.embedding_service import EmbeddingDimensionError

logger = logging.getLogger(__name__)


@dataclass
class RankedSchemeMatch:
    scheme_id: int
    name: str
    slug: str
    description: str | None
    category: str | None
    state: str | None
    similarity_score: float
    official_url: str | None
    last_verified_at: datetime | None


def cosine_similarity(vec_a: list[float], vec_b: list[float]) -> float:
    """Compute exact cosine similarity between two equal-length vectors."""
    if len(vec_a) != len(vec_b):
        raise EmbeddingDimensionError(
            f"Vector dimension mismatch: {len(vec_a)} vs {len(vec_b)}."
        )
    dot = sum(a * b for a, b in zip(vec_a, vec_b))
    norm_a = math.sqrt(sum(a * a for a in vec_a))
    norm_b = math.sqrt(sum(b * b for b in vec_b))
    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0
    return dot / (norm_a * norm_b)


class SearchRepository:
    """Vector similarity retrieval repository using pgvector or exact fallback."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def _pgvector_enabled(self) -> bool:
        result = self.db.execute(
            text("SELECT 1 FROM pg_extension WHERE extname = 'vector'")
        ).scalar()
        return bool(result)

    def search_by_cosine_similarity(
        self,
        *,
        query_vector: list[float],
        model_identifier: str,
        expected_dimensions: int,
        limit: int,
    ) -> list[RankedSchemeMatch]:
        if len(query_vector) != expected_dimensions:
            raise EmbeddingDimensionError(
                f"Query embedding dimensions ({len(query_vector)}) do not match "
                f"configured dimensions ({expected_dimensions})."
            )

        if self._pgvector_enabled():
            return self._search_with_pgvector(
                query_vector=query_vector,
                model_identifier=model_identifier,
                expected_dimensions=expected_dimensions,
                limit=limit,
            )

        logger.info(
            "pgvector extension is not enabled; using exact cosine similarity over stored vectors."
        )
        return self._search_with_exact_fallback(
            query_vector=query_vector,
            model_identifier=model_identifier,
            expected_dimensions=expected_dimensions,
            limit=limit,
        )

    def _search_with_pgvector(
        self,
        *,
        query_vector: list[float],
        model_identifier: str,
        expected_dimensions: int,
        limit: int,
    ) -> list[RankedSchemeMatch]:
        vector_literal = "[" + ",".join(str(x) for x in query_vector) + "]"
        sql = text(
            """
            SELECT
                s.id AS scheme_id,
                s.name,
                s.slug,
                s.description,
                c.name AS category,
                s.state,
                (1 - (se.embedding::vector <=> CAST(:query_vec AS vector))) AS similarity_score,
                s.official_url,
                s.last_verified_at
            FROM scheme_embeddings se
            JOIN schemes s ON s.id = se.scheme_id
            LEFT JOIN categories c ON c.id = s.category_id
            WHERE se.model_identifier = :model_id
              AND se.embedding_dimensions = :dims
              AND se.embedding IS NOT NULL
            ORDER BY (se.embedding::vector <=> CAST(:query_vec AS vector)) ASC, s.id ASC
            LIMIT :limit
            """
        )
        rows = self.db.execute(
            sql,
            {
                "query_vec": vector_literal,
                "model_id": model_identifier,
                "dims": expected_dimensions,
                "limit": limit,
            },
        ).mappings()

        return [
            RankedSchemeMatch(
                scheme_id=int(row["scheme_id"]),
                name=str(row["name"]),
                slug=str(row["slug"]),
                description=row["description"],
                category=row["category"],
                state=row["state"],
                similarity_score=round(float(row["similarity_score"]), 6),
                official_url=row["official_url"],
                last_verified_at=row["last_verified_at"],
            )
            for row in rows
        ]

    def _search_with_exact_fallback(
        self,
        *,
        query_vector: list[float],
        model_identifier: str,
        expected_dimensions: int,
        limit: int,
    ) -> list[RankedSchemeMatch]:
        stmt = (
            select(SchemeEmbedding)
            .options(
                joinedload(SchemeEmbedding.scheme).joinedload(Scheme.category),
            )
            .where(
                SchemeEmbedding.model_identifier == model_identifier,
                SchemeEmbedding.embedding.is_not(None),
            )
        )
        records = list(self.db.scalars(stmt).unique().all())
        if not records:
            return []

        matches: list[RankedSchemeMatch] = []
        mismatched_found = False

        for record in records:
            if record.embedding is None or record.scheme is None:
                continue
            if (
                record.embedding_dimensions != expected_dimensions
                or len(record.embedding) != expected_dimensions
            ):
                mismatched_found = True
                continue

            score = cosine_similarity(query_vector, record.embedding)
            scheme = record.scheme
            matches.append(
                RankedSchemeMatch(
                    scheme_id=scheme.id,
                    name=scheme.name,
                    slug=scheme.slug,
                    description=scheme.description,
                    category=scheme.category.name if scheme.category else None,
                    state=scheme.state,
                    similarity_score=round(score, 6),
                    official_url=scheme.official_url,
                    last_verified_at=scheme.last_verified_at,
                )
            )

        if not matches and mismatched_found:
            raise EmbeddingDimensionError(
                f"Indexed embeddings for model '{model_identifier}' do not match "
                f"configured dimensions ({expected_dimensions})."
            )

        matches.sort(key=lambda item: (-item.similarity_score, item.scheme_id))
        return matches[:limit]
