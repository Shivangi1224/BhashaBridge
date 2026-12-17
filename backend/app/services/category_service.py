from sqlalchemy.orm import Session

from app.models.category import Category
from app.repositories.category_repository import CategoryRepository


class CategoryService:
    """Business logic layer for scheme categories."""

    def __init__(self, db: Session) -> None:
        self.repository = CategoryRepository(db)

    def list_categories(self) -> list[Category]:
        return self.repository.list_categories()
