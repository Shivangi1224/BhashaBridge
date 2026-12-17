from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.search import SearchRequest, SearchResponse, SearchResultItem
from app.services.embedding_service import (
    EmbeddingError,
    EmbeddingValidationError,
    Param2EmbeddingService,
)
from app.services.search_service import SearchService

router = APIRouter(prefix="/search", tags=["Semantic Search"])


def get_embedding_service() -> Param2EmbeddingService:
    return Param2EmbeddingService()


@router.post("", response_model=SearchResponse)
def semantic_search(
    request: SearchRequest,
    db: Session = Depends(get_db),
    embedding_service: Param2EmbeddingService = Depends(get_embedding_service),
) -> SearchResponse:
    service = SearchService(db=db, embedding_service=embedding_service)
    try:
        matches = service.search(query=request.query, limit=request.limit)
    except EmbeddingValidationError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        ) from exc
    except EmbeddingError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Semantic search is currently unavailable: {exc}",
        ) from exc

    results = [
        SearchResultItem(
            scheme_id=match.scheme_id,
            name=match.name,
            slug=match.slug,
            description=match.description,
            category=match.category,
            state=match.state,
            similarity_score=match.similarity_score,
            official_url=match.official_url,
            last_verified_at=match.last_verified_at,
        )
        for match in matches
    ]
    return SearchResponse(
        query=request.query,
        language=request.language,
        results=results,
    )
