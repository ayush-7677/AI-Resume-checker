# AI Resume Roaster

A full-stack MERN application that puts a resume under fire: it parses a PDF, scores it against a target role with Google Gemini, explains every deduction, rewrites weak bullets, and keeps every version immutable so you can diff your progress.

![Stack](https://img.shields.io/badge/stack-MERN-5b5bd6) ![AI](https://img.shields.io/badge/AI-Gemini%202.5%20Flash-4285f4) ![License](https://img.shields.io/badge/license-MIT-22c55e)

## What it does

- **PDF ingestion** — drag in a resume, extract text with `pdf-parse`, and structure it into a typed resume schema.
- **ATS scoring** — a 0–100 score with dimension breakdowns (impact, keywords, formatting, clarity, relevance), strengths, issues, and missing keywords.
- **Bullet rewrites** — 10–15 truthful, ATS-friendly rewrites with reasoning. Apply selected rewrites or all of them.
- **Immutable versions** — the original upload is always V1. Each applied rewrite creates a new version; nothing is edited in place.
- **Diffs** — word-level or line-level comparison between any two versions.
- **PDF export** — download the active version as a clean, single-column ATS-safe PDF built with React-PDF.
- **Analytics** — score trends, readiness gauge, recurring issues, keyword gaps, per-resume performance, and a full audit timeline.
- **Polish** — light/dark themes, ⌘K command palette, responsive layout, toasts, and rate-limited AI endpoints.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 19, React Router 7, TanStack Query, Axios, Tailwind CSS 4, Framer Motion, Recharts, Lucide, React-PDF, Sonner |
| Backend | Node.js 20+, Express 5, Mongoose 9 / MongoDB, Zod, JWT (httpOnly cookies), bcrypt, Multer, `pdf-parse`, `@google/genai` |
| AI | Google Gemini 2.5 Flash with structured JSON output schemas |

## Project structure

```
AI_resume_checker/
├── backend/
│   ├── src/
│   │   ├── config/          # env validation, Mongo connection, Gemini client
│   │   ├── middleware/      # auth, upload, validation, rate limits, errors
│   │   ├── models/          # User, Resume, ResumeVersion, Analysis
│   │   ├── routes/          # auth, resumes, analyses, analytics
│   │   ├── services/        # PDF parsing, Gemini, versions, diffs, analytics
│   │   ├── utils/           # schemas, JWT, error helpers
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios client + endpoint modules
│   │   ├── components/      # ui, layout, dashboard, resume, analysis, insights, pdf
│   │   ├── contexts/        # auth + theme
│   │   ├── hooks/           # data + command palette hooks
│   │   ├── pages/           # landing, auth, dashboard, workspace, insights, archive, history, profile
│   │   ├── index.css        # Tailwind v4 theme tokens and utilities
│   │   └── main.jsx
│   └── vite.config.js
├── package.json             # root convenience scripts
└── README.md
```

## Getting started

### Prerequisites

- Node.js **20 or newer**
- A MongoDB database (local `mongod` or MongoDB Atlas)
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey) — or use demo mode (below)

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Fill in `.env` before starting:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/ai_resume_roaster
JWT_SECRET=at_least_32_random_characters_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

The API validates the environment with Zod at startup and exits with a readable error if anything is missing. Health check: `GET http://localhost:5000/api/health`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` to `http://localhost:5000` by default.

### 3. Root scripts

From the repository root:

```bash
npm run install:all   # installs root, backend, and frontend deps
npm run dev:all       # runs API + web together with concurrently
npm run build         # production build of the frontend
npm start             # start the backend without nodemon
```

## Demo mode (no Gemini quota needed)

Set `GEMINI_API_KEY=demo` in `backend/.env` to use a deterministic local AI engine. It exercises the entire product flow — parsing, scoring, issues, keyword analysis, rewrites, versioning, diffs, and PDF export — without calling Google.

```env
GEMINI_API_KEY=demo
```

Demo mode is intentionally heuristic. Its parser stitches lines from PDF text extraction and can misread unusually wrapped PDFs. With a real key, Gemini receives the raw text plus explicit instructions to repair extraction artifacts, so results are materially better. Delete the demo key and restart the backend to switch to the real model.

### Port 5000 busy on macOS

macOS AirPlay Receiver often owns port 5000. Use another port for the API:

```env
# backend/.env
PORT=5050
```

```bash
# terminal, before starting the frontend
VITE_API_PROXY=http://localhost:5050 npm --prefix frontend run dev
```

If you deploy the API separately from the frontend, set `VITE_API_URL` (e.g. `https://api.example.com/api`) at build time instead of relying on the dev proxy. Make sure `CLIENT_URL` on the backend matches the exact origin serving the frontend so credentialed CORS works.

## Environment variables

### Backend

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `PORT` | no | `5000` | API port |
| `NODE_ENV` | no | `development` | `development`, `production`, or `test` |
| `MONGODB_URI` | yes | — | Must start with `mongodb://` or `mongodb+srv://` |
| `JWT_SECRET` | yes | — | Minimum 32 characters |
| `JWT_EXPIRES_IN` | no | `7d` | `jsonwebtoken` duration string |
| `CLIENT_URL` | no | `http://localhost:5173` | Exact frontend origin for CORS |
| `GEMINI_API_KEY` | yes | — | Use `demo` for the local engine |
| `GEMINI_MODEL` | no | `gemini-2.5-flash` | Any structured-output capable Gemini model |

### Frontend

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `VITE_API_URL` | no | `/api` | Absolute API base URL; omit to use the dev proxy |
| `VITE_API_PROXY` | no | `http://localhost:5000` | Dev-server proxy target only |

## API overview

All routes except auth registration/login/logout and the health check require the `token` httpOnly cookie.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness check |
| `POST` | `/api/auth/register` | Create an account and set the auth cookie |
| `POST` | `/api/auth/login` | Sign in |
| `POST` | `/api/auth/logout` | Clear the auth cookie |
| `GET` | `/api/auth/me` | Current session user |
| `PATCH` | `/api/auth/profile` | Update name / default target role |
| `PATCH` | `/api/auth/password` | Change password |
| `POST` | `/api/resumes/upload` | Upload a PDF and create V1 |
| `GET` | `/api/resumes` | List resumes with version counts |
| `GET` | `/api/resumes/:resumeId` | Resume detail, versions, active version, latest analysis |
| `GET` | `/api/resumes/:resumeId/diff` | Word/line diff between two versions |
| `POST` | `/api/resumes/:resumeId/versions` | Apply selected rewrites and create a new version |
| `DELETE` | `/api/resumes/:resumeId` | Delete a resume and its versions/analyses |
| `POST` | `/api/analyses` | Run an ATS analysis for a version and target role |
| `GET` | `/api/analytics/dashboard` | KPIs, score evolution, readiness, version stack, activity |
| `GET` | `/api/analytics/insights` | Recurring issues, keyword gaps, trends, per-resume stats |
| `GET` | `/api/analytics/versions` | Searchable/sortable version archive |
| `GET` | `/api/analytics/history` | Paginated audit timeline |

Request bodies and query parameters are validated with Zod. Errors use a consistent `{ message, errors? }` shape.

## Data model and immutability

- `User` — email, bcrypt hash, name, default target role.
- `Resume` — owner, title, original file name, latest version pointer and number.
- `ResumeVersion` — the full `rawText` and structured resume snapshot, source (`upload` or `ai_rewrite`), parent version, applied rewrite IDs.
- `Analysis` — score, dimensions, issues, strengths, keywords, bullet rewrites, target role, linked to exactly one version.

Uploading creates **V1** from the original PDF. Applying rewrites calls the version service, which mutates a **copy** of the parent's structured data, re-renders deterministic raw text, and inserts a new version — the parent is never modified. Analyses belong to a specific version, so switching versions shows that version's own history and requires a fresh analysis when none exists.

## Security and limits

- Passwords hashed with bcrypt; JWT stored in an httpOnly, same-site cookie.
- `helmet`-style hardening via disabled `x-powered-by`, strict CORS, and JSON body size limits.
- Rate limiting on auth and AI routes to protect the Gemini quota and blunt brute-force attempts.
- Uploads restricted to PDF MIME type and a bounded file size (Multer memory storage).
- Ownership checks on every resume, version, and analysis query.
- All AI output is validated and normalized before storage; malformed rewrites are dropped.

## Scripts

| Command | Location | Description |
| --- | --- | --- |
| `npm run dev` | `backend` | Start API with nodemon |
| `npm start` | `backend` | Start API with Node |
| `npm run check` | `backend` | Syntax-check the server entry |
| `npm run dev` | `frontend` | Vite dev server |
| `npm run build` | `frontend` | Production build to `frontend/dist` |
| `npm run preview` | `frontend` | Preview the production build |
| `npm run dev:all` | root | Run API and web concurrently |

## Troubleshooting

- **`MONGODB_URI is required` or similar at boot** — copy `backend/.env.example` to `backend/.env` and fill every required value. `JWT_SECRET` must be at least 32 characters.
- **CORS / cookie errors** — `CLIENT_URL` must exactly match the frontend origin, including scheme and port. Cookies require `withCredentials`, which the Axios client already sets.
- **`EADDRINUSE` on port 5000** — AirPlay Receiver likely owns it on macOS. Move the API to `5050` and start Vite with `VITE_API_PROXY=http://localhost:5050`.
- **Gemini quota / 429** — use `GEMINI_API_KEY=demo` while developing, or wait for quota to reset. AI endpoints are also rate limited per user/IP.
- **PDF export opens a blank tab** — generation is dynamic; make sure pop-up/downloads are allowed for the site. The file is named `<NAME>_V<version>.pdf`.
- **A rewrite version has no score** — expected. Analyses are version-specific, so run a fresh analysis on the new version.

## License

MIT — use it, fork it, roast responsibly.
