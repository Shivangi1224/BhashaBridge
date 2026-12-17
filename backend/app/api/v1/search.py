from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.search import (
    SEMANTIC_SEARCH_DISCLAIMER,
    SearchRequest,
    SearchResponse,
    SearchResultItem,
)
from app.services.embedding_service import (
    EmbeddingError,
    EmbeddingValidationError,
    Param2EmbeddingService,
)
from app.services.search_service import SearchService
from app.services.translation_service import detect_query_language, translate_many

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

    target_lang = detect_query_language(request.query, request.language)

    texts_to_translate: list[str] = [SEMANTIC_SEARCH_DISCLAIMER]
    for match in matches:
        texts_to_translate.append(match.name)
        if match.description:
            texts_to_translate.append(match.description)
        if match.category:
            texts_to_translate.append(match.category)
        if match.state:
            texts_to_translate.append(match.state)

    translated = translate_many(texts_to_translate, target_lang)

    results = [
        SearchResultItem(
            scheme_id=match.scheme_id,
            name=translated.get(match.name, match.name),
            slug=match.slug,
            description=(
                translated.get(match.description, match.description)
                if match.description
                else None
            ),
            category=(
                translated.get(match.category, match.category)
                if match.category
                else None
            ),
            state=(
                translated.get(match.state, match.state)
                if match.state
                else None
            ),
            similarity_score=match.similarity_score,
            official_url=match.official_url,
            last_verified_at=match.last_verified_at,
        )
        for match in matches
    ]
    return SearchResponse(
        query=request.query,
        language=target_lang,
        disclaimer=translated.get(SEMANTIC_SEARCH_DISCLAIMER, SEMANTIC_SEARCH_DISCLAIMER),
        results=results,
    )
