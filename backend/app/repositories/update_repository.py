from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models.government_update import GovernmentUpdate


class UpdateRepository:
    """Data access layer for verified GovernmentUpdate records."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def list_verified_updates(
        self,
        *,
        page: int,
        page_size: int,
    ) -> tuple[list[GovernmentUpdate], int]:
        verified_filter = GovernmentUpdate.verified_at.is_not(None)

        count_stmt = select(func.count(GovernmentUpdate.id)).where(verified_filter)
        total = int(self.db.scalar(count_stmt) or 0)

        stmt = (
            select(GovernmentUpdate)
            .options(joinedload(GovernmentUpdate.data_source))
            .where(verified_filter)
            .order_by(
                GovernmentUpdate.published_at.desc().nullslast(),
                GovernmentUpdate.id.desc(),
            )
            .offset((page - 1) * page_size)
            .limit(page_size)
        )

        items = list(self.db.scalars(stmt).unique().all())
        return items, total
