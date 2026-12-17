from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.common import PaginatedResponse
from app.schemas.update import GovernmentUpdateResponse
from app.services.update_service import UpdateService

router = APIRouter(prefix="/updates", tags=["Government Updates"])


@router.get("", response_model=PaginatedResponse[GovernmentUpdateResponse])
def list_verified_updates(
    page: int = Query(default=1, ge=1, description="1-based page number"),
    page_size: int = Query(
        default=20, ge=1, le=100, description="Number of updates per page"
    ),
    db: Session = Depends(get_db),
) -> PaginatedResponse[GovernmentUpdateResponse]:
    service = UpdateService(db)
    updates, total = service.list_verified_updates(page=page, page_size=page_size)
    items = [GovernmentUpdateResponse.model_validate(update) for update in updates]
    return PaginatedResponse.build(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
    )
