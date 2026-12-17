from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.category import CategoryListResponse, CategoryResponse
from app.services.category_service import CategoryService

router = APIRouter(prefix="/categories", tags=["Categories"])


@router.get("", response_model=CategoryListResponse)
def list_categories(db: Session = Depends(get_db)) -> CategoryListResponse:
    service = CategoryService(db)
    categories = service.list_categories()
    items = [CategoryResponse.model_validate(category) for category in categories]
    return CategoryListResponse(items=items, total=len(items))
