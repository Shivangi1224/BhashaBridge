from fastapi import APIRouter, Depends, HTTPException, Path, Query, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.common import PaginatedResponse
from app.schemas.scheme import SchemeDetail, SchemeSummary
from app.services.scheme_service import SchemeService

router = APIRouter(prefix="/schemes", tags=["Schemes"])


@router.get("", response_model=PaginatedResponse[SchemeSummary])
def list_schemes(
    page: int = Query(default=1, ge=1, description="1-based page number"),
    page_size: int = Query(
        default=20, ge=1, le=100, description="Number of schemes per page"
    ),
    category_slug: str | None = Query(
        default=None, max_length=160, description="Optional category slug filter"
    ),
    state: str | None = Query(
        default=None, max_length=120, description="Optional state filter"
    ),
    db: Session = Depends(get_db),
) -> PaginatedResponse[SchemeSummary]:
    service = SchemeService(db)
    schemes, total = service.list_schemes(
        page=page,
        page_size=page_size,
        category_slug=category_slug,
        state=state,
    )
    items = [SchemeSummary.model_validate(scheme) for scheme in schemes]
    return PaginatedResponse.build(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/{scheme_id}", response_model=SchemeDetail)
def get_scheme_detail(
    scheme_id: int = Path(..., gt=0, description="Unique scheme identifier"),
    db: Session = Depends(get_db),
) -> SchemeDetail:
    service = SchemeService(db)
    scheme = service.get_scheme(scheme_id)
    if scheme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scheme not found.",
        )
    return SchemeDetail.model_validate(scheme)
