# Gorilla Animal Feeds – Quarterly Report System

## Architecture

- **Backend**: Node.js + Express + PostgreSQL
- **Frontend**: React + Vite + Tailwind CSS

## Roles

| Role  | Access |
|-------|--------|
| admin | View all reports, approve / mark outgoing / delete |
| user  | Submit quarterly reports, see success/error feedback |

---

## Setup

### 1. Database

Run the full schema (adds `users` table and `status` column):

```sql
\i backend/src/config/schema.sql
```

Or run the new parts manually if you already have the other tables:

```sql
CREATE TABLE IF NOT EXISTS users (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT        NOT NULL,
  email      TEXT        NOT NULL UNIQUE,
  password   TEXT        NOT NULL,
  role       TEXT        NOT NULL DEFAULT 'user' CHECK (role IN ('admin','user')),
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE reports ADD COLUMN IF NOT EXISTS submitted_by UUID REFERENCES users(id);
ALTER TABLE reports ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending'
  CHECK (status IN ('pending','approved','outgoing'));
```

### 2. Backend

```bash
cd backend
npm install
npm run seed      # creates admin@gorilla.com / admin1234
npm run dev
```

Add to `backend/.env`:
```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/gorilla_reports
PORT=4000
JWT_SECRET=your-secret-key-here
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Default Admin Credentials

| Field    | Value             |
|----------|-------------------|
| Email    | admin@gorilla.com |
| Password | admin1234         |

> ⚠ Change the password after first login by re-running `seed-admin.js` with a new password.

---

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/register | Public | Register user |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | Any | Current user |
| GET | /api/reports | Admin | All reports |
| GET | /api/reports/:id | Admin | Single report |
| POST | /api/reports | User | Submit report |
| PATCH | /api/reports/:id/status | Admin | Approve/outgoing/pending |
| DELETE | /api/reports/:id | Admin | Delete report |
