# Policy Claims Dashboard

An accessible, full-stack sample project by **Venkata Lakshmi Kothapalli** (Full Stack Developer) that models a finance/insurance claims workflow with **fictional sample data only** — no real customer, employer, or proprietary data.

![Architecture diagram](docs/architecture.svg)

## Features
- Summary cards: total claims, in review, approved, total amount
- Live search by claim ID, policyholder, or claim type
- Status filter (In Review, Approved, Pending Documents, Denied)
- Accessible data table (caption, scoped headers, status as text — not color-only, labelled controls, `aria-live` results)
- REST API: list/filter claims, summary, create a claim, update claim status
- Shared claim logic (`lib/claims.js`) used by the API and covered by tests

## Tech stack
React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Node.js (built-in `http` REST API), REST APIs, WCAG accessibility. Tests use Node's built-in test runner; the same logic is structured for Jest / React Testing Library in a larger app.

## Architecture / flowchart
```mermaid
flowchart LR
  A[React + TypeScript UI<br/>Search · Filter · Summary · Table] -->|fetch /api/claims| B[Node.js REST API<br/>GET · POST · PATCH]
  B --> C[Shared claim logic<br/>filter · summarize · validate]
  C --> D[(In-memory sample data)]
  C --> E[Automated tests]
```

## Run it (zero install)
```bash
node server/server.js
# open http://localhost:3001
```
The Node server serves a demo page (`public/index.html`) plus the API, so it runs with no dependencies. The React/TypeScript source for the same UI lives in `src/` (`App.tsx`, `components/ClaimTable.tsx`, `components/SummaryCards.tsx`).

## API
- `GET /api/claims?status=In%20Review&q=life` — list/filter claims
- `GET /api/claims/summary` — counts and total amount
- `POST /api/claims` — create a claim `{ policyholder, type, amount, priority }`
- `PATCH /api/claims/:id/status` — update status `{ status }`

## Tests
```bash
npm test   # node --test tests/claims.test.js
```
Covers status filtering, search, summary math, and claim validation.

## What this demonstrates
Component-based React UI with TypeScript types, REST API design, shared business logic between client/server/tests, accessible tables and forms, and clean separation of UI, API, and data layers — patterns used in enterprise finance/insurance web applications.
