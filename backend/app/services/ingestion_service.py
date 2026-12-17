import re
from dataclasses import dataclass
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.data_source import DataSource
from app.models.government_update import GovernmentUpdate
from app.models.scheme import Scheme
from app.schemas.ingestion import OfficialDatasetImport


def slugify(value: str) -> str:
    """Create a normalized URL-safe slug from a name."""
    cleaned = re.sub(r"[^a-z0-9]+", "-", value.strip().lower())
    return cleaned.strip("-")


@dataclass
class IngestionSummary:
    data_sources_upserted: int = 0
    categories_upserted: int = 0
    schemes_upserted: int = 0
    updates_upserted: int = 0


class IngestionService:
    """Controlled, idempotent ingestion service for verified official datasets."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def ingest_dataset(self, payload: OfficialDatasetImport) -> IngestionSummary:
        summary = IngestionSummary()

        source_by_url: dict[str, DataSource] = {}
        for item in payload.data_sources:
            url_str = str(item.source_url)
            existing = self.db.scalar(
                select(DataSource).where(DataSource.source_url == url_str)
            )
            if existing is None:
                existing = DataSource(
                    source_name=item.source_name.strip(),
                    source_url=url_str,
                    source_type=item.source_type.strip(),
                    last_checked_at=item.last_checked_at,
                )
                self.db.add(existing)
            else:
                existing.source_name = item.source_name.strip()
                existing.source_type = item.source_type.strip()
                existing.last_checked_at = item.last_checked_at
            self.db.flush()
            source_by_url[url_str] = existing
            summary.data_sources_upserted += 1

        category_by_slug: dict[str, Category] = {}
        for item in payload.categories:
            cat_slug = item.slug.strip() if item.slug else slugify(item.name)
            existing = self.db.scalar(
                select(Category).where(Category.slug == cat_slug)
            )
            if existing is None:
                existing = Category(
                    name=item.name.strip(),
                    slug=cat_slug,
                    description=item.description.strip() if item.description else None,
                )
                self.db.add(existing)
            else:
                existing.name = item.name.strip()
                existing.description = (
                    item.description.strip() if item.description else None
                )
            self.db.flush()
            category_by_slug[cat_slug] = existing
            summary.categories_upserted += 1

        scheme_by_slug: dict[str, Scheme] = {}
        for item in payload.schemes:
            sch_slug = item.slug.strip() if item.slug else slugify(item.name)
            category_id = None
            if item.category_slug:
                cat = category_by_slug.get(item.category_slug) or self.db.scalar(
                    select(Category).where(Category.slug == item.category_slug)
                )
                if cat is None:
                    raise ValueError(
                        f"Referenced category_slug '{item.category_slug}' does not exist."
                    )
                category_id = cat.id

            source_id = None
            if item.source_url:
                src_url = str(item.source_url)
                src = source_by_url.get(src_url) or self.db.scalar(
                    select(DataSource).where(DataSource.source_url == src_url)
                )
                if src is None:
                    raise ValueError(
                        f"Referenced source_url '{src_url}' does not exist."
                    )
                source_id = src.id

            existing = self.db.scalar(
                select(Scheme).where(Scheme.slug == sch_slug)
            )
            if existing is None:
                existing = Scheme(
                    name=item.name.strip(),
                    slug=sch_slug,
                    description=item.description.strip() if item.description else None,
                    category_id=category_id,
                    target_beneficiaries=item.target_beneficiaries,
                    eligibility_criteria=item.eligibility_criteria,
                    benefits=item.benefits,
                    application_process=item.application_process,
                    required_documents=item.required_documents,
                    state=item.state.strip() if item.state else None,
                    official_url=str(item.official_url) if item.official_url else None,
                    source_id=source_id,
                    last_verified_at=item.last_verified_at,
                )
                self.db.add(existing)
            else:
                existing.name = item.name.strip()
                existing.description = (
                    item.description.strip() if item.description else None
                )
                existing.category_id = category_id
                existing.target_beneficiaries = item.target_beneficiaries
                existing.eligibility_criteria = item.eligibility_criteria
                existing.benefits = item.benefits
                existing.application_process = item.application_process
                existing.required_documents = item.required_documents
                existing.state = item.state.strip() if item.state else None
                existing.official_url = (
                    str(item.official_url) if item.official_url else None
                )
                existing.source_id = source_id
                existing.last_verified_at = item.last_verified_at

            self.db.flush()
            scheme_by_slug[sch_slug] = existing
            summary.schemes_upserted += 1

        for item in payload.government_updates:
            upd_url = str(item.source_url)
            source_id = None
            if item.data_source_url:
                ds_url = str(item.data_source_url)
                src = source_by_url.get(ds_url) or self.db.scalar(
                    select(DataSource).where(DataSource.source_url == ds_url)
                )
                if src is None:
                    raise ValueError(
                        f"Referenced data_source_url '{ds_url}' does not exist."
                    )
                source_id = src.id

            scheme_id = None
            if item.scheme_slug:
                sch = scheme_by_slug.get(item.scheme_slug) or self.db.scalar(
                    select(Scheme).where(Scheme.slug == item.scheme_slug)
                )
                if sch is None:
                    raise ValueError(
                        f"Referenced scheme_slug '{item.scheme_slug}' does not exist."
                    )
                scheme_id = sch.id

            existing = self.db.scalar(
                select(GovernmentUpdate).where(GovernmentUpdate.source_url == upd_url)
            )
            if existing is None:
                existing = GovernmentUpdate(
                    title=item.title.strip(),
                    description=item.description.strip() if item.description else None,
                    source_url=upd_url,
                    source_id=source_id,
                    scheme_id=scheme_id,
                    published_at=item.published_at,
                    verified_at=item.verified_at,
                )
                self.db.add(existing)
            else:
                existing.title = item.title.strip()
                existing.description = (
                    item.description.strip() if item.description else None
                )
                existing.source_id = source_id
                existing.scheme_id = scheme_id
                existing.published_at = item.published_at
                existing.verified_at = item.verified_at

            self.db.flush()
            summary.updates_upserted += 1

        self.db.commit()
        return summary
