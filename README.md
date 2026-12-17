<div align="center">

# 🌐 BhashaBridge

### Breaking Language Barriers, One Search at a Time.

**Discover Government Schemes in Your Language.**

A multilingual, AI-powered government scheme discovery platform designed to make public welfare information more accessible across India.

Built with **Param 2 Embeddings**, **React**, **FastAPI**, and **PostgreSQL + pgvector**.

<br>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

<br>

**One India. Many Languages. Equal Opportunities.**

</div>

---

## 📖 Overview

India offers numerous government welfare schemes supporting students, farmers, women, entrepreneurs, senior citizens, and many other communities.

However, discovering the right scheme can be challenging.

Government scheme information is often distributed across multiple portals, written in different languages, and presented using terminology that may be unfamiliar to ordinary citizens.

As a result, individuals may struggle to discover opportunities that could benefit them.

**BhashaBridge aims to solve this problem.**

BhashaBridge is a multilingual government scheme discovery platform that enables users to search for relevant schemes using natural language.

Instead of requiring users to know exact scheme names or keywords, the platform uses **semantic search powered by the Param 2 Embedding API** to understand the meaning behind their queries.

Our goal is simple:

> Make government scheme discovery accessible, intuitive, and language-independent.

---

## 🎯 The Problem

Despite the availability of government welfare programs, several barriers make scheme discovery difficult.

### 🌍 Language Barriers

Many government portals primarily provide information in English or a limited number of regional languages.

Citizens who are more comfortable with their native language may struggle to find relevant information.

### 🔎 Keyword-Dependent Searching

Traditional search systems often rely on exact keywords.

A user searching for "financial help for college" might miss a scholarship scheme described using different terminology.

### 🧩 Fragmented Information

Government schemes are distributed across multiple central and state government websites.

Users often need to browse several portals to find relevant opportunities.

### 📋 Complex Eligibility Information

Scheme eligibility criteria may involve age, income, occupation, location, education, and other conditions.

Understanding these requirements can be difficult without clear explanations.

### 📢 Limited Awareness

People may be eligible for government benefits without knowing that the corresponding schemes exist.

---

## 💡 Our Solution

**BhashaBridge bridges the gap between citizens and government opportunities through multilingual semantic search.**

Users can describe their needs in a supported Indian language, and the platform retrieves government schemes that are semantically relevant to their queries.

For example:

**User Query (Marathi):**

> मला विद्यार्थ्यांसाठी शिष्यवृत्ती हवी आहे

**English Meaning:**

> I need a scholarship for students.

**Potential Matching Scheme Description:**

> Financial assistance and scholarships for students pursuing higher education.

Although the query and description use different languages, multilingual embeddings can help identify their semantic relationship.

This allows users to discover relevant schemes without needing to translate their questions manually or remember exact scheme names.

---

## ✨ Key Features

### 🌐 1. Multilingual Search

Enable users to search for government schemes in supported Indian languages.

The platform aims to reduce dependence on English-language searching.

### 🧠 2. AI-Powered Semantic Search

Move beyond traditional keyword matching.

Using the **Param 2 Embedding API**, BhashaBridge represents queries and scheme descriptions as numerical vectors.

These embeddings help identify information based on semantic similarity.

### 🔄 3. Cross-Language Discovery

Allow queries written in one supported language to retrieve relevant scheme information stored in another supported language.

For example:

- Marathi query → English scheme description
- Hindi query → English scheme description
- English query → Relevant government schemes

Cross-language retrieval quality depends on the supported languages and embedding model performance.

### 🎯 4. Relevance-Based Ranking

Rank matching government schemes using vector similarity.

More semantically relevant schemes appear higher in search results.

### 🏛️ 5. Detailed Scheme Information

Provide useful scheme information, including:

- Scheme name
- Description and objectives
- Eligibility criteria
- Benefits
- Target beneficiaries
- Application process
- Official application links
- Source information

Information availability depends on the underlying scheme data.

### 📢 6. Government Scheme Updates

The platform is designed to support monitoring announcements and updates published by government sources.

Updates should be verified against official information before being displayed as confirmed.

### 📱 7. Responsive User Experience

Build an accessible, responsive interface designed for use across desktop and mobile devices.

---

## ⚙️ How BhashaBridge Works

BhashaBridge uses an **embedding-based semantic retrieval pipeline**.

### Step-by-Step Process

**Step 1: Multilingual Query**

A user enters a natural-language query describing the type of government assistance they need.

**Step 2: Query Processing**

The React frontend sends the query to the FastAPI backend.

**Step 3: Embedding Generation**

The backend sends the query to the Param 2 Embedding API.

The API generates a numerical vector representing the query.

**Step 4: Vector Search**

The query embedding is compared against previously generated embeddings of government scheme descriptions stored in PostgreSQL using pgvector.

**Step 5: Similarity Ranking**

Cosine similarity is used to identify and rank semantically relevant schemes.

**Step 6: Results**

The backend returns matching schemes along with available descriptions, eligibility information, benefits, and official links.

---

## 🔄 System Workflow

```mermaid
flowchart TD
    A[👤 User] --> B[🌐 Multilingual Search Query]
    B --> C[⚛️ React Frontend]
    C --> D[🚀 FastAPI Backend]
    D --> E[🧠 Param 2 Embedding API]
    E --> F[Query Embedding]
    F --> G[(PostgreSQL + pgvector)]
    G --> H[Cosine Similarity Search]
    H --> I[Relevance Ranking]
    I --> J[Relevant Government Schemes]
    J --> C
    C --> K[📋 Search Results]
```

---

## 🏗️ System Architecture

BhashaBridge follows a modular architecture consisting of three primary layers.

### 1. Frontend Layer

Responsible for:

- Multilingual search interface
- User interactions
- Search result presentation
- Scheme detail views
- API communication
- Responsive design

**Technologies:** React, TypeScript, Vite, Tailwind CSS, TanStack Query

### 2. Backend Layer

Responsible for:

- REST API endpoints
- Query validation
- Embedding API communication
- Search processing
- Scheme retrieval
- Database operations
- Result ranking

**Technologies:** Python, FastAPI, Pydantic, SQLAlchemy, Alembic

### 3. Data and Semantic Search Layer

Responsible for:

- Storing government scheme information
- Storing vector embeddings
- Performing vector similarity searches
- Retrieving matching scheme metadata

**Technologies:** PostgreSQL, pgvector, Param 2 Embedding API

---

## 🛠️ Technology Stack

Our technology choices prioritize maintainability, modularity, and efficient semantic retrieval.

### 🎨 Frontend

| Technology | Purpose |
|-----------|---------|
| React.js | Component-based user interface |
| TypeScript | Type-safe frontend development |
| Vite | Fast development and build tooling |
| Tailwind CSS | Responsive and consistent styling |
| TanStack Query | API data fetching and server-state management |

### ⚡ Backend

| Technology | Purpose |
|-----------|---------|
| Python | Backend programming and data processing |
| FastAPI | REST API development |
| Pydantic | Data validation and request schemas |
| SQLAlchemy | Database operations and ORM |
| Alembic | Database schema migrations |

### 🧠 AI and Semantic Search

| Technology | Purpose |
|-----------|---------|
| Param 2 Embedding API | Multilingual text embedding generation |
| Vector Embeddings | Numerical representation of text |
| Cosine Similarity | Semantic similarity measurement |
| pgvector | Vector storage and similarity retrieval |

### 🗄️ Database and Infrastructure

| Technology | Purpose |
|-----------|---------|
| PostgreSQL | Relational database |
| pgvector | Vector similarity search |
| Git | Version control |
| GitHub | Repository hosting and collaboration |
| Docker | Containerized development |
| GitHub Actions | Continuous integration |
| Vercel | Planned frontend deployment |
| Render | Planned backend deployment |

---

## 🧠 Why Param 2 Embeddings?

Traditional keyword-based search systems compare the words used in a query with words appearing in documents.

However, two sentences can express similar meanings without sharing the same words.

Embedding models address this problem by converting text into numerical representations that capture semantic information.

**BhashaBridge uses the Param 2 Embedding API as the foundation of its semantic search pipeline.**

### Example

**Search Query:**

> मुझे कॉलेज की पढ़ाई के लिए आर्थिक सहायता चाहिए

**Meaning:**

> I need financial assistance for college education.

**Scheme Description:**

> Scholarship programs providing financial support to students pursuing higher education.

Although the sentences use different languages and vocabulary, multilingual embeddings may place them close together in vector space.

This allows the application to retrieve potentially relevant schemes.

### Cosine Similarity

BhashaBridge uses cosine similarity to compare embedding vectors.

The similarity between vectors A and B is calculated as:

$$
\text{Cosine Similarity}(A,B) =
\frac{A \cdot B}{\|A\| \|B\|}
$$

Where:

- **A** represents the user query embedding.
- **B** represents a scheme description embedding.
- **A · B** represents their dot product.
- **||A|| and ||B||** represent their vector magnitudes.

Higher cosine similarity generally indicates greater similarity in vector direction.

### Why This Matters

Semantic search enables:

- Natural-language searching
- Reduced dependence on exact keywords
- Cross-language information retrieval
- Relevance-based scheme discovery

**Important:** Semantic similarity does not guarantee that a user is eligible for a scheme. Eligibility must be evaluated using the scheme's official requirements.

---

## 🏛️ Government Data Sources

BhashaBridge aims to use information published through reliable government portals.

| Source | Purpose |
|--------|---------|
| [myScheme](https://www.myscheme.gov.in/) | Government scheme discovery |
| [National Portal of India](https://www.india.gov.in/) | Government resources and information |
| [Open Government Data Platform](https://www.data.gov.in/) | Public government datasets |
| [Press Information Bureau](https://pib.gov.in/) | Government announcements and updates |

### Data Reliability

We aim to follow these principles:

- Prioritize official government sources.
- Preserve original scheme references.
- Avoid presenting unverified information as confirmed.
- Verify eligibility and application details against official sources.
- Provide links to original government portals.

Government scheme requirements and availability may change over time.

---

## 📂 Project Structure

```text
BhashaBridge/
│
├── frontend/
│   ├── public/images/         # Authentic Indian editorial photography
│   ├── src/
│   │   ├── animations/        # Motion transitions, GSAP setup, landing-only Lenis
│   │   ├── components/        # Layout, home, search, schemes, updates, Radix UI
│   │   ├── hooks/             # TanStack Query hooks
│   │   ├── pages/             # Lazy-loaded application routes
│   │   ├── services/          # Typed FastAPI API clients
│   │   ├── styles/            # Tailwind CSS v4 @theme tokens & typography
│   │   ├── types/             # TypeScript API contracts
│   │   └── utils/             # Language registry & scheme image mapping
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── vercel.json
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── api/v1/            # Health, schemes, categories, updates, search routes
│   │   ├── core/              # Pydantic Settings configuration
│   │   ├── db/                # SQLAlchemy Base, engine, and session lifecycle
│   │   ├── models/            # Normalized PostgreSQL ORM models
│   │   ├── repositories/      # SQLAlchemy & pgvector cosine-distance queries
│   │   ├── schemas/           # Pydantic request/response & ingestion schemas
│   │   ├── services/          # Param 2 client, indexing, search, translation, ingestion
│   │   └── main.py            # FastAPI application entrypoint
│   ├── alembic/               # Database migrations
│   ├── data/                  # 30 verified Government of India schemes & eval dataset
│   ├── docs/                  # Official JSON import format documentation
│   ├── scripts/               # Ingestion, indexing, and search evaluation CLIs
│   ├── tests/                 # 17 automated pytest integration & unit tests
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
│
├── evaluation/                # Benchmark queries and recorded evaluation results
├── scripts/dev-all.mjs        # Unified local runner (`npm run all`)
├── .github/workflows/ci.yml   # GitHub Actions CI (Frontend build + Backend pytest)
├── docker-compose.yml         # PostgreSQL+pgvector, FastAPI, and Nginx frontend
├── render.yaml                # Render deployment blueprint for backend
├── package.json               # Root scripts (`npm run all`)
├── .env.example               # Root environment variable template
├── .gitignore
└── README.md
```

---

## 🤖 Model Calls & Live Results

### 1. BharatGen Param 2 Embedding API
- **Endpoint**: `POST ${PARAM_API_URL}` (`/v1/embeddings`, OpenAI-compatible)
- **Model**: `param2-embedding` (`PARAM_EMBEDDING_DIMENSIONS=2048`)
- **Where called**:
  - **Offline/CLI Indexing** ([index_schemes.py](backend/scripts/index_schemes.py)): Batch-embeds all 30 verified scheme documents and stores 2048-d vectors in PostgreSQL (`scheme_embeddings`).
  - **Live Query Search** ([embedding_service.py](backend/app/services/embedding_service.py)): Embeds the user's natural-language query in any of the 23 supported languages and ranks schemes via `pgvector` cosine distance (`<=>`).

### 2. Query-Language Response Translation
- **Where called** ([translation_service.py](backend/app/services/translation_service.py)): Auto-detects the query's Unicode script (or uses the selected language) and batch-translates returned scheme names, descriptions, categories, disclaimers, and scheme detail fields into the user's search language with in-memory caching.

### 3. Verified Evaluation Summary
- **Dataset**: 30 verified Central Government schemes across 8 categories (`PM-KISAN`, `AB-PMJAY`, `PMMY`, `NSP`, `CSSS`, `PMKVY`, `MGNREGA`, `PMAY-U/G`, `Sukanya Samriddhi Yojana`, etc.)
- **Search Benchmark** (`evaluation/results.md`): **Top-1 Accuracy `4/4 (100.00%)`**, **MRR@5 `1.0000`** across Hindi, Marathi, and English queries.
- **Automated Tests**: `17 passed` (`pytest -v`), `npm run build` (`tsc -b && vite build`) passed with 0 errors.

---

## 🚀 Getting Started

### ⚡ One-Command Local Startup (Recommended)

After completing initial setup (`frontend/npm install`, `backend` venv + `pip install`, and PostgreSQL `bhashabridge` database), start PostgreSQL check, Alembic migrations, FastAPI backend, and Vite frontend together from the root:

```bash
npm run all
```

### ✅ Prerequisites

Make sure the following are installed:

- Node.js and npm
- Python 3.11+
- PostgreSQL
- pgvector extension
- Git

You will also need valid Param 2 API credentials.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/BhashaBridge.git
cd BhashaBridge
```

Replace `YOUR_USERNAME` with the repository owner's GitHub username.

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

### 3. Backend Setup

Open another terminal at the project root.

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

**Windows Command Prompt:**

```cmd
venv\Scripts\activate.bat
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### 4. Environment Configuration

Create a `.env` file inside the `backend` directory.

Example:

```env
PARAM_API_KEY=your_param_api_key

PARAM_API_URL=your_param_api_endpoint

PARAM_MODEL=your_model_identifier

DATABASE_URL=your_postgresql_connection_string
```

Replace these placeholders with your actual configuration.

The exact Param 2 API configuration must follow the API provider's documentation.

**Security Note:** Never commit API keys, access tokens, database passwords, or `.env` files containing secrets to GitHub.

### 5. Database Setup

Create a PostgreSQL database for BhashaBridge.

Enable the pgvector extension in the target database:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Configure the database connection through the backend environment variables.

Apply database migrations if configured:

```bash
alembic upgrade head
```

### 6. Start the Backend

Run:

```bash
uvicorn app.main:app --reload
```

Interactive API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

### 7. Data Ingestion & Embedding Indexing

Ingest verified government scheme records and generate Param 2 embeddings:

```bash
cd backend
python -m scripts.ingest_data data/verified_schemes.json
python -m scripts.index_schemes
```

### 8. Testing & Evaluation Commands

**Frontend (TypeScript + Production Build):**

```bash
cd frontend
npm run build
```

**Backend (pytest against isolated `bhashabridge_test` PostgreSQL DB):**

```bash
cd backend
pytest -v
```

**Multilingual Search Evaluation (requires live Param 2 credentials + indexed schemes):**

```bash
cd backend
python -m scripts.evaluate_search
```

### 9. Docker Compose (Optional Local Container Stack)

```bash
docker compose up --build
```

- PostgreSQL + `pgvector`: `localhost:5432`
- FastAPI Backend: `http://localhost:8000`
- React Frontend (Nginx): `http://localhost:5173`

### 10. Deployment Preparation (Vercel + Render)

- **Frontend (`frontend/vercel.json`)**: Configured with SPA fallback rewrites for Vercel. Set `VITE_API_BASE_URL` in Vercel to your deployed backend URL (e.g., `https://your-api.onrender.com/api/v1`).
- **Backend (`render.yaml`)**: Configured for Render Web Service (`alembic upgrade head` pre-deploy, `/api/v1/health` health check). Set `DATABASE_URL` (managed PostgreSQL with `pgvector`), `PARAM_API_KEY`, `PARAM_API_URL`, `PARAM_MODEL`, and `FRONTEND_ORIGIN` in Render environment variables.

### 11. Known Limitations

- The verified dataset currently contains **30 Central Government schemes across 8 categories** and **3 verified updates**; state-specific schemes can be added anytime via `scripts/ingest_data.py`.
- Static interface navigation labels remain in English while search queries, search results, and scheme detail pages dynamically return content in the user's search language across 23 supported languages.
- Semantic similarity scores measure conceptual relevance and **do not** determine scheme eligibility.

---

## 🔍 Example Search Scenarios

BhashaBridge is designed to support natural-language scheme discovery across different user needs.

| Language | Example Query | Search Intent |
|----------|---------------|---------------|
| English | Scholarships for college students | Education assistance |
| Hindi | किसानों के लिए सरकारी सहायता | Farmer support schemes |
| Marathi | महिलांसाठी सरकारी योजना | Women's welfare schemes |
| English | Financial support for small businesses | Entrepreneurship support |
| Hindi | बुजुर्गों के लिए पेंशन योजना | Senior citizen pension schemes |

The actual quality of results depends on scheme coverage, language support, and embedding performance.

---

## 🛣️ Development Roadmap

### Phase 1: Core Platform

- [x] Build responsive frontend interface
- [x] Set up FastAPI backend
- [x] Configure PostgreSQL and pgvector
- [x] Integrate Param 2 Embedding API
- [x] Create scheme database schema
- [x] Implement semantic search endpoint
- [x] Display ranked search results

### Phase 2: Better Discovery

- [x] Expand supported Indian languages
- [x] Add scheme category filters
- [x] Add state-based filtering
- [x] Add detailed scheme pages
- [x] Improve multilingual search evaluation
- [x] Add verified official application links

### Phase 3: Intelligent Assistance

- [ ] Introduce eligibility-based filters
- [ ] Improve search relevance and ranking
- [ ] Add location-based scheme discovery
- [x] Implement government announcement monitoring
- [ ] Introduce scheme comparison functionality
- [x] Improve accessibility and mobile usability

### Phase 4: Scalability and Deployment

- [x] Containerize application using Docker
- [x] Configure automated testing
- [x] Set up GitHub Actions CI
- [ ] Deploy frontend
- [ ] Deploy backend
- [ ] Monitor API performance
- [ ] Optimize vector search performance

---

## 🌟 Future Possibilities

We envision BhashaBridge evolving into a more comprehensive government scheme discovery platform.

Potential future enhancements include:

### 🗣️ Voice-Based Search

Allow users to describe their needs using speech in supported regional languages.

### 📍 Location-Aware Discovery

Recommend state-specific and regionally relevant government schemes.

### ✅ Eligibility Assistance

Help users understand which schemes they may qualify for based on voluntarily provided information.

### 🔔 Scheme Notifications

Notify users about newly introduced or updated schemes relevant to their interests.

### ♿ Accessibility Improvements

Build simpler interfaces for users with limited digital literacy.

### 📊 Better Search Evaluation

Measure multilingual retrieval quality using representative queries and verified relevant scheme matches.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add your feature description"
```

5. Push your branch.

```bash
git push origin feature/your-feature-name
```

6. Open a Pull Request describing your changes.

Please ensure that contributions align with the project's goal of making government scheme information more accessible.

---

## ⚠️ Disclaimer

BhashaBridge is an independent educational and hackathon project.

It is **not affiliated with, sponsored by, or endorsed by the Government of India or any government department**.

The platform is intended to assist users in discovering potentially relevant government schemes.

Search results, semantic similarity scores, and platform-provided information do not independently confirm eligibility or guarantee access to benefits.

Users should always verify:

- Scheme eligibility
- Application requirements
- Required documents
- Deadlines
- Scheme availability
- Official application procedures

through the respective government portals before applying.

---

## 🌱 Our Vision

Access to opportunities should not depend on the language someone speaks.

A student searching for a scholarship, a farmer seeking financial assistance, or an entrepreneur exploring government support should be able to discover relevant information without navigating complex terminology or multiple websites.

**BhashaBridge aims to make that possible.**

We believe technology should make public information easier to discover, understand, and access.

> **Because language should never be a barrier to opportunity.**

---

<div align="center">

### 🌐 BhashaBridge

**Bridging Languages. Connecting Opportunities. Empowering India.**

🇮🇳 **One India. Many Languages. Equal Opportunities.**

<br>

### ⭐ Support the Project

If you find BhashaBridge interesting, consider giving this repository a star!

**Made with ❤️ for a more accessible digital India.**

</div>