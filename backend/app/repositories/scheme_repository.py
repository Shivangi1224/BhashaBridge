from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models.category import Category
from app.models.scheme import Scheme


class SchemeRepository:
    """Data access layer for Scheme records."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def list_schemes(
        self,
        *,
        page: int,
        page_size: int,
        category_slug: str | None = None,
        state: str | None = None,
    ) -> tuple[list[Scheme], int]:
        filters = []
        if category_slug:
            filters.append(Scheme.category.has(Category.slug == category_slug.strip()))
        if state:
            filters.append(func.lower(Scheme.state) == state.strip().lower())

        count_stmt = select(func.count(Scheme.id))
        if filters:
            count_stmt = count_stmt.where(*filters)
        total = int(self.db.scalar(count_stmt) or 0)

        stmt = (
            select(Scheme)
            .options(joinedload(Scheme.category))
            .order_by(Scheme.id.asc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        if filters:
            stmt = stmt.where(*filters)

        items = list(self.db.scalars(stmt).unique().all())
        return items, total

    def get_scheme_by_id(self, scheme_id: int) -> Scheme | None:
        stmt = (
            select(Scheme)
            .options(
                joinedload(Scheme.category),
                joinedload(Scheme.data_source),
            )
            .where(Scheme.id == scheme_id)
        )
        return self.db.scalar(stmt)
