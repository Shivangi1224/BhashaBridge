from sqlalchemy.orm import Session

from app.repositories.search_repository import RankedSchemeMatch, SearchRepository
from app.services.embedding_service import Param2EmbeddingService


class SearchService:
    """Coordinates multilingual query embedding and cosine similarity retrieval."""

    def __init__(
        self,
        db: Session,
        embedding_service: Param2EmbeddingService,
    ) -> None:
        self.repository = SearchRepository(db)
        self.embedding_service = embedding_service

    def search(
        self,
        *,
        query: str,
        limit: int,
    ) -> list[RankedSchemeMatch]:
        query_vector = self.embedding_service.embed_text(query)
        return self.repository.search_by_cosine_similarity(
            query_vector=query_vector,
            model_identifier=self.embedding_service.model_identifier,
            expected_dimensions=self.embedding_service.expected_dimensions,
            limit=limit,
        )
