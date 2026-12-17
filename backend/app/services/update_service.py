from sqlalchemy.orm import Session

from app.models.government_update import GovernmentUpdate
from app.repositories.update_repository import UpdateRepository


class UpdateService:
    """Business logic layer for verified government updates."""

    def __init__(self, db: Session) -> None:
        self.repository = UpdateRepository(db)

    def list_verified_updates(
        self,
        *,
        page: int,
        page_size: int,
    ) -> tuple[list[GovernmentUpdate], int]:
        return self.repository.list_verified_updates(
            page=page,
            page_size=page_size,
        )
