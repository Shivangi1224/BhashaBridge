"""Evaluate multilingual semantic search quality against verified relevance judgments."""

import json
from pathlib import Path
import sys

from app.core.config import get_settings
from app.db.session import SessionLocal
from app.services.embedding_service import EmbeddingError, Param2EmbeddingService
from app.services.search_service import SearchService


def main() -> int:
    dataset_path = Path("data/search_evaluation.json")
    if not dataset_path.is_file():
        print(f"Evaluation dataset not found: {dataset_path}")
        return 1

    data = json.loads(dataset_path.read_text(encoding="utf-8"))
    cases = [c for c in data.get("cases", []) if c.get("expected_scheme_slugs")]
    if not cases:
        print("No evaluation cases with expected_scheme_slugs found.")
        return 1

    settings = get_settings()
    embedding_service = Param2EmbeddingService(settings=settings)

    top1_hits = 0
    mrr_total = 0.0

    with SessionLocal() as session:
        search_service = SearchService(db=session, embedding_service=embedding_service)
        for case in cases:
            try:
                matches = search_service.search(query=case["query"], limit=5)
            except EmbeddingError as exc:
                print(f"Evaluation aborted ({case['id']}): {exc}")
                return 1

            expected = set(case["expected_scheme_slugs"])
            returned_slugs = [m.slug for m in matches]
            if returned_slugs and returned_slugs[0] in expected:
                top1_hits += 1

            rank_score = 0.0
            for idx, slug in enumerate(returned_slugs, start=1):
                if slug in expected:
                    rank_score = 1.0 / idx
                    break
            mrr_total += rank_score

            print(
                f"[{case['id']}] ({case['language']}) top={returned_slugs[:3]} expected={sorted(expected)}"
            )

    total = len(cases)
    print(f"Top-1 Accuracy: {top1_hits}/{total} ({top1_hits / total:.2%})")
    print(f"MRR@5: {mrr_total / total:.4f}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
