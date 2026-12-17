"""Controlled CLI script for ingesting verified government scheme datasets."""

import json
import sys
from pathlib import Path

from app.db.session import SessionLocal
from app.schemas.ingestion import OfficialDatasetImport
from app.services.ingestion_service import IngestionService


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python -m scripts.ingest_data <path_to_verified_dataset.json>")
        return 1

    dataset_path = Path(sys.argv[1])
    if not dataset_path.is_file():
        print(f"Error: Dataset file not found: {dataset_path}")
        return 1

    raw_data = json.loads(dataset_path.read_text(encoding="utf-8"))
    payload = OfficialDatasetImport.model_validate(raw_data)

    with SessionLocal() as session:
        service = IngestionService(session)
        try:
            summary = service.ingest_dataset(payload)
        except Exception:
            session.rollback()
            raise

    print(
        "Ingestion complete:",
        f"data_sources={summary.data_sources_upserted},",
        f"categories={summary.categories_upserted},",
        f"schemes={summary.schemes_upserted},",
        f"updates={summary.updates_upserted}",
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
