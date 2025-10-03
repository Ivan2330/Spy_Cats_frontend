# Spy Cat Agency — Frontend (Next.js 14)

## Overview

This repository contains the **Spy Cats Dashboard** — a minimal, focused UI that integrates with the FastAPI backend from the assessment.
The app uses **Next.js 14 App Router** and plain React (JavaScript). Styling is kept minimal via a small CSS theme in `app/globals.css`.

**Scope:** Spy Cats CRUD only — list, create, update salary, delete.

**Tech:** Next.js 14 · React 18 · App Router · Fetch API

---

## Features

* Display all spy cats in a table.
* Create a new cat (`name`, `years_experience`, `breed`, `salary`).
* Edit a cat’s **salary** inline.
* Delete a cat.
* Graceful API error handling (validation and business errors surfaced to the UI).
* Backend base URL is configured via environment variable.

---

## Project Structure

```
Spy_Cat_frontend/
├─ app/
│  ├─ globals.css         # Minimal dashboard theme
│  ├─ layout.js           
│  └─ page.jsx            
├─ components/
│  ├─ CatForm.jsx         
│  └─ CatTable.jsx        
├─ lib/
│  └─ api.js              
├─ public/
│  └─ sca-logo.svg
├─ .env.example           # NEXT_PUBLIC_API_BASE sample
├─ next.config.mjs
├─ package.json           
├─ package-lock.json
├─ .env.local             # local env (not committed)
├─ .next/                 
├─ node_modules/          # Dependencies (generated)
└─ README.md
```

---

## Prerequisites

* Node.js **>= 18**
* Running backend (FastAPI) from the same assessment:

  * Base URL (default in examples): `http://localhost:8000`

---

## Environment Variables

Create `.env.local` from the example and set the backend URL:

```bash
cp .env.example .env.local
```

```bash
# .env.local
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

---

## Install & Run

### Development

```bash
npm install
npm run dev
# App: http://localhost:3000
```

### Production build

```bash
npm run build
npm start
# App: http://localhost:3000
```

---

## How it works (integration)

The app talks to the backend using a small fetch-wrapper in `lib/api.js`:

* `GET  /cats` — list all cats
* `POST /cats` — create a cat
* `PATCH /cats/{id}/salary` — update salary
* `DELETE /cats/{id}` — delete a cat

`NEXT_PUBLIC_API_BASE` is concatenated with the route path inside `apiFetch(path, options)`. Non-2xx responses are parsed and surfaced as readable error messages to the UI.

---

## Quick QA checklist

1. Start the backend (`uvicorn app.main:app --reload`) and ensure DB is migrated.
2. In this frontend project:

   * `cp .env.example .env.local` and keep `NEXT_PUBLIC_API_BASE=http://localhost:8000`
   * `npm install && npm run dev`
3. In the UI:

   * Create a cat with a valid breed (validated by backend via TheCatAPI).
   * See the new cat appear in the table.
   * Edit the salary inline and confirm it persists after reload.
   * Delete the cat and confirm it is removed from the list.
4. Negative cases:

   * Try creating a cat with an invalid breed and confirm the validation error appears.
   * If a backend business rule rejects an action, confirm the UI shows the error message.

---

## Scripts

```bash
npm run dev     # Start Next.js in development mode (port 3000)
npm run build   # Production build
npm start       # Run production server (port 3000)
npm run lint    # Placeholder (not configured)
```

---

## Notes

* This repo intentionally keeps styling minimal; the focus is on clear API integration and correctness of CRUD flows.
* The app uses the **App Router** (`app/`), not `pages/`.

---

## Troubleshooting

* **404/Failed requests:** verify `NEXT_PUBLIC_API_BASE` and that the backend is running.
* **CORS errors:** ensure backend CORS allows `http://localhost:3000`.
* **Breed validation errors:** make sure you enter a valid breed as recognized by TheCatAPI.

---
