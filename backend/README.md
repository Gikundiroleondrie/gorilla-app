# Gorilla Reports – Backend API

Express + PostgreSQL REST API with a clean 3-layer architecture.

## Architecture

```
src/
├── controllers/        HTTP layer — parse request, call service, send response
│   └── reportController.js
├── services/           Business logic — orchestration, validation, transactions
│   └── reportService.js
├── repositories/       Data access layer — all raw SQL queries live here
│   └── reportRepository.js
├── routes/             Express router — wires URLs to controller methods
│   └── reports.js
├── middleware/         Cross-cutting concerns
│   ├── errorHandler.js
│   └── requestLogger.js
├── config/
│   ├── db.js           PostgreSQL connection pool
│   └── schema.sql      Database schema (run once to set up tables)
└── index.js            App entry point
```

## Layer responsibilities

| Layer        | File                      | Responsibility                                      |
|--------------|---------------------------|-----------------------------------------------------|
| Route        | `routes/reports.js`       | Maps HTTP verbs + paths to controller methods       |
| Controller   | `controllers/reportController.js` | Reads req, calls service, writes res        |
| Service      | `services/reportService.js` | Business logic, transactions, error throwing      |
| Repository   | `repositories/reportRepository.js` | Raw SQL — no business logic here          |

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env — set DATABASE_URL to your PostgreSQL connection string
   ```

3. **Create database and run schema**
   ```bash
   psql -U postgres -c "CREATE DATABASE gorilla_reports;"
   psql -U postgres -d gorilla_reports -f src/config/schema.sql
   ```

4. **Start the server**
   ```bash
   npm run dev    # development with nodemon
   npm start      # production
   ```

## API Endpoints

| Method | Endpoint          | Description                        |
|--------|-------------------|------------------------------------|
| GET    | /api/reports      | List all reports                   |
| GET    | /api/reports/:id  | Get one report with all sections   |
| POST   | /api/reports      | Create a full report (transaction) |
| DELETE | /api/reports/:id  | Delete a report                    |
| GET    | /health           | Health check                       |
