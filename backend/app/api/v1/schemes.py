from fastapi import APIRouter, Depends, HTTPException, Path, Query, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.common import PaginatedResponse
from app.schemas.scheme import SchemeDetail, SchemeSummary
from app.schemas.search import SUPPORTED_LANGUAGES
from app.services.scheme_service import SchemeService
from app.services.translation_service import translate_structured_field, translate_text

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
    lang: str | None = Query(
        default=None, max_length=10, description="Optional response language code"
    ),
    db: Session = Depends(get_db),
) -> SchemeDetail:
    service = SchemeService(db)
    scheme = service.get_scheme(scheme_id)
    if scheme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scheme not found.",
        )

    detail = SchemeDetail.model_validate(scheme)
    target_lang = lang.strip().lower() if lang else "en"
    if target_lang and target_lang != "en" and target_lang in SUPPORTED_LANGUAGES:
        detail.name = translate_text(detail.name, target_lang)
        if detail.description:
            detail.description = translate_text(detail.description, target_lang)
        if detail.state:
            detail.state = translate_text(detail.state, target_lang)
        if detail.category:
            detail.category.name = translate_text(detail.category.name, target_lang)
        detail.target_beneficiaries = translate_structured_field(
            detail.target_beneficiaries, target_lang
        )
        detail.eligibility_criteria = translate_structured_field(
            detail.eligibility_criteria, target_lang
        )
        detail.benefits = translate_structured_field(detail.benefits, target_lang)
        detail.application_process = translate_structured_field(
            detail.application_process, target_lang
        )
        detail.required_documents = translate_structured_field(
            detail.required_documents, target_lang
        )

    return detail
