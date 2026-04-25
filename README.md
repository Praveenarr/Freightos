# Rick & Morty — Interdimensional Character Database

A React + Vite application that fetches and displays characters from the [Rick and Morty API](https://rickandmortyapi.com/).

## Features

- 🛸 **Character Cards** — Each character displayed as a `Character` component showing name, image, and status
- 📄 **Pagination** — Navigate through all pages using the `?page=` query parameter
- 🔍 **Filter by Name** — Debounced text input search
- 🎯 **Filter by Status** — Dropdown selector for Alive / Dead
- ⚡ **No CORS issues** — The Rick and Morty API has CORS enabled natively; requests go directly from the browser
- 🎨 **Dimensional sci-fi design** — Orbitron + Exo 2 fonts, portal animations, glowing status badges
- ♿ **Accessible** — Semantic HTML, ARIA labels, keyboard-navigable pagination

## Tech Stack

- **Vite** (bundler)
- **React 18** (UI)
- **Axios** (HTTP client)
- **CSS custom properties** (theming)

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   └── Character.jsx     # Character card component (memo-wrapped)
├── hooks/
│   └── useCharacters.js  # Custom hook: fetching, pagination, filtering
├── App.jsx               # Root component with state & layout
├── App.css               # All component styles
├── index.css             # Global reset + CSS variables + keyframes
└── main.jsx              # React entry point
```

## Key Decisions

### Component Structure
- `App` owns all state (page, status, name) and passes down to the custom hook
- `Character` is a pure presentational component wrapped in `React.memo` to prevent unnecessary re-renders
- `useCharacters` custom hook isolates all data-fetching logic

### Performance
- `React.memo` on `Character` prevents re-render when siblings change
- `useCallback` on handlers prevents recreation on every render
- Debounced name input (400ms) reduces API calls while typing
- `loading="lazy"` on images for faster initial render

### CORS
The Rick and Morty API returns `Access-Control-Allow-Origin: *` on all responses, so no proxy or workaround is needed.

### Error Handling
- API 404 (no results for a filter) shows an empty state rather than an error
- Network errors show a retry screen
- Loading state shows a portal spinner
