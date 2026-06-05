# Gorilla Reports – Frontend

React + Vite + Tailwind frontend for the quarterly report data entry system.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   Runs on http://localhost:5173 and proxies `/api` to `http://localhost:4000`.

3. **Build for production**
   ```bash
   npm run build
   ```

## Pages

| Route          | Description                   |
|----------------|-------------------------------|
| `/`            | Dashboard – list of reports   |
| `/new`         | Create a new quarterly report |
| `/report/:id`  | View a saved report           |

## Stack

- **React 18** + **React Router 6**
- **Vite** – build tool
- **Tailwind CSS** – utility styling
- **TanStack Query** – server state / data fetching
- **Axios** – HTTP client

## Design

Dark theme with a distinctive Syne / DM Sans typographic pairing and a lime-green accent color (`#C8F060`).
