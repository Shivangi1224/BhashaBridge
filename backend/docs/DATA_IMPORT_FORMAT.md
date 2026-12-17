# Official Government Data Import Format

BhashaBridge ingests only **real, verifiable government scheme records** sourced from official Government of India portals (such as `myscheme.gov.in`, `india.gov.in`, `data.gov.in`, and `pib.gov.in`).

Fictional, synthetic, or unverified records are rejected. All `official_url`, `source_url`, and `data_source_url` fields are validated against official `.gov.in`, `.nic.in`, or `.org.in` domains.

## Expected JSON Structure

```json
{
  "data_sources": [
    {
      "source_name": "myScheme Portal",
      "source_url": "https://www.myscheme.gov.in/",
      "source_type": "official_portal",
      "last_checked_at": "2026-12-17T00:00:00Z"
    }
  ],
  "categories": [
    {
      "name": "Education & Learning",
      "slug": "education-learning",
      "description": "Scholarships and educational financial assistance schemes."
    }
  ],
  "schemes": [
    {
      "name": "Verified Official Scheme Name",
      "slug": "verified-official-scheme-name",
      "description": "Official scheme summary.",
      "category_slug": "education-learning",
      "target_beneficiaries": ["Students"],
      "eligibility_criteria": ["Criteria item 1", "Criteria item 2"],
      "benefits": ["Benefit item 1"],
      "application_process": ["Step 1", "Step 2"],
      "required_documents": ["Aadhaar Card", "Income Certificate"],
      "state": "Central",
      "official_url": "https://www.myscheme.gov.in/schemes/example",
      "source_url": "https://www.myscheme.gov.in/",
      "last_verified_at": "2026-12-17T00:00:00Z"
    }
  ],
  "government_updates": [
    {
      "title": "Official Announcement Title",
      "description": "Verified update summary.",
      "source_url": "https://pib.gov.in/PressReleasePage.aspx?PRID=000000",
      "data_source_url": "https://www.myscheme.gov.in/",
      "scheme_slug": "verified-official-scheme-name",
      "published_at": "2026-12-17T00:00:00Z",
      "verified_at": "2026-12-17T00:00:00Z"
    }
  ]
}
```

## Notes

- **Idempotency**: Running the ingestion CLI multiple times updates existing rows matched by `source_url` (for `data_sources` and `government_updates`) or `slug` (for `categories` and `schemes`) without duplicating rows.
- **Verification Gate**: `GET /api/v1/updates` returns only rows where `verified_at` is non-null.
- **Running Ingestion**:
  ```bash
  cd backend
  .\venv\Scripts\python.exe -m scripts.ingest_data path/to/verified_dataset.json
  ```
