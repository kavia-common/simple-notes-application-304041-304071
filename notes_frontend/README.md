# Simple Notes (Frontend)

Astro-based frontend for a simple notes app where users can **create, view, edit, search, and delete notes**.

## Features

- Notes list with search/filter
- Create + edit note (Markdown supported)
- View note (rendered Markdown)
- Delete note with confirmation
- Responsive card-based layout (sidebar + main)
- Light/Dark mode toggle
- Accessible controls (labels, focus states, skip link)

## Data Layer

This frontend currently uses a **localStorage-backed repository** (no backend required).

The repository is implemented behind a small interface in:

- `src/lib/notes/repository.ts`

This is designed to be swapped later for an HTTP API implementation using:

- `PUBLIC_API_BASE`

## Environment Variables

This project respects the existing public env vars. Commonly relevant:

- `PUBLIC_API_BASE` (future API base URL for swapping the repository)
- `PUBLIC_PORT` (dev server port; configured to 3000 in `astro.config.mjs`)

## Run locally

From `simple-notes-application-304041-304071/notes_frontend`:

```bash
npm install
npm run dev
```

App runs on:

- http://localhost:3000

## Build

```bash
npm run build
npm run preview
```
