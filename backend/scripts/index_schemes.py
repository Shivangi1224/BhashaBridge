"""Controlled CLI script to index verified schemes using Param 2 embeddings."""

import argparse

from app.core.config import get_settings
from app.db.session import SessionLocal
from app.services.embedding_service import EmbeddingError, Param2EmbeddingService
from app.services.indexing_service import SchemeIndexingService


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate and store Param 2 embeddings for verified schemes."
    )
    parser.add_argument(
        "--batch-size",
        type=int,
        default=16,
        help="Number of schemes to embed per Param 2 API batch request.",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Regenerate embeddings even if scheme content hash has not changed.",
    )
    args = parser.parse_args()

    settings = get_settings()
    embedding_service = Param2EmbeddingService(settings=settings)

    with SessionLocal() as session:
        indexer = SchemeIndexingService(session, embedding_service)
        try:
            summary = indexer.index_schemes(
                batch_size=args.batch_size,
                force=args.force,
            )
        except EmbeddingError as exc:
            session.rollback()
            print(f"Indexing aborted: {exc}")
            return 1
        except Exception:
            session.rollback()
            raise

    print(
        "Indexing complete:",
        f"total={summary.total_schemes},",
        f"indexed={summary.indexed},",
        f"skipped_unchanged={summary.skipped_unchanged},",
        f"failed={summary.failed}",
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
