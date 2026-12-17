from sqlalchemy.orm import Session

from app.models.scheme import Scheme
from app.repositories.scheme_repository import SchemeRepository


class SchemeService:
    """Business logic layer for government schemes."""

    def __init__(self, db: Session) -> None:
        self.repository = SchemeRepository(db)

    def list_schemes(
        self,
        *,
        page: int,
        page_size: int,
        category_slug: str | None = None,
        state: str | None = None,
    ) -> tuple[list[Scheme], int]:
        return self.repository.list_schemes(
            page=page,
            page_size=page_size,
            category_slug=category_slug,
            state=state,
        )

    def get_scheme(self, scheme_id: int) -> Scheme | None:
        return self.repository.get_scheme_by_id(scheme_id)
