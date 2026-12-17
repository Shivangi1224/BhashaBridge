from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.category import Category


class CategoryRepository:
    """Data access layer for Category records."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def list_categories(self) -> list[Category]:
        stmt = select(Category).order_by(Category.name.asc())
        return list(self.db.scalars(stmt).all())
