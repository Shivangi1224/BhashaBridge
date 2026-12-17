# BhashaBridge — Evaluation & Test Results

## 1. Live Multilingual Semantic Search Evaluation

- **Embedding Model**: `param2-embedding` (`PARAM_EMBEDDING_DIMENSIONS=2048`)
- **Vector Store**: PostgreSQL 18.6 + `pgvector 1.0.0` (cosine distance `<=>`)
- **Indexed Dataset**: 30 verified Government of India schemes across 8 categories

### Benchmark Outputs (`python -m scripts.evaluate_search`)

| Case ID | Language | Query | Top-1 Returned Scheme | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| `eval-hi-farmer-support` | Hindi (`hi`) | किसानों के लिए आर्थिक सहायता | `pm-kisan` | `pm-kisan` | Pass |
| `eval-mr-farmer-support` | Marathi (`mr`) | शेतकऱ्यांसाठी वार्षिक आर्थिक मदत योजना | `pm-kisan` | `pm-kisan` | Pass |
| `eval-en-health-insurance` | English (`en`) | Cashless hospital treatment insurance for low-income families | `ab-pmjay` | `ab-pmjay` | Pass |
| `eval-hi-small-business-loan` | Hindi (`hi`) | छोटे व्यवसाय के लिए बिना गारंटी का ऋण | `pmmy` | `pmmy` | Pass |

- **Top-1 Accuracy**: `4/4 (100.00%)`
- **MRR@5**: `1.0000`

### Live Query-Language Response Translation Check
- Hindi query (`किसानों के लिए आर्थिक सहायता`) → returns `language: "hi"`, `प्रधानमंत्री किसान सम्मान निधि (पीएम-किसान)`
- Marathi query (`मला कॉलेजच्या शिक्षणासाठी शिष्यवृत्ती हवी आहे`) → returns `language: "mr"`, `कॉलेज आणि युनिव्हर्सिटी विद्यार्थ्यांसाठी शिष्यवृत्तीची केंद्रीय क्षेत्र योजना (CSSS)`

## 2. Automated Test Suites

- **Backend (`pytest -v`)**: `17 passed` (isolated `bhashabridge_test` PostgreSQL DB)
- **Frontend (`npm run build`)**: `tsc -b && vite build` passed (`0` TypeScript errors, `0` npm production vulnerabilities)
