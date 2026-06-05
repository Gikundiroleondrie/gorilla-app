-- Gorilla Animal Feeds – Quarterly Report Schema
-- Run this file against your PostgreSQL database to set up all tables.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ────────────────────────────────────────────────
-- REPORTS  (one row per quarterly submission)
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reports (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  quarter     TEXT        NOT NULL,          -- e.g. 'Q1-2026'
  period_start DATE,
  period_end   DATE,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- ────────────────────────────────────────────────
-- EMPLOYEES
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS employees (
  id          UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id   UUID  NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  month       TEXT  NOT NULL CHECK (month IN ('jan','feb','mar')),
  male        INT   DEFAULT 0,
  female      INT   DEFAULT 0,
  permanent   INT   DEFAULT 0,
  casual      INT   DEFAULT 0,
  youth       INT   DEFAULT 0,
  pwd         INT   DEFAULT 0
);

-- ────────────────────────────────────────────────
-- PRODUCTION  (tonnes)
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS production (
  id            UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id     UUID          NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  month         TEXT          NOT NULL CHECK (month IN ('jan','feb','mar')),
  feed_type     TEXT          NOT NULL CHECK (feed_type IN ('pigs','poultry')),
  volume_tonnes NUMERIC(10,2) DEFAULT 0
);

-- ────────────────────────────────────────────────
-- FINANCIALS  (Rwf)
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS financials (
  id         UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id  UUID    NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  month      TEXT    NOT NULL CHECK (month IN ('jan','feb','mar')),
  feed_type  TEXT    CHECK (feed_type IN ('pigs','poultry')),  -- nullable for profit/investment
  category   TEXT    NOT NULL CHECK (category IN ('sales','exports','profit','investment')),
  amount_rwf BIGINT  DEFAULT 0
);

-- ────────────────────────────────────────────────
-- MACHINE UTILIZATION
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS machine_utilization (
  id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id        UUID          NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  month            TEXT          NOT NULL CHECK (month IN ('jan','feb','mar')),
  capacity_tonnes  NUMERIC(10,2) DEFAULT 0,
  utilization_pct  NUMERIC(5,2)  DEFAULT 0
);

-- ────────────────────────────────────────────────
-- CHALLENGES
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS challenges (
  id              UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id       UUID    NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  challenge       TEXT,
  special_request TEXT,
  sort_order      INT     DEFAULT 0
);

-- ────────────────────────────────────────────────
-- INDEXES
-- ────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_employees_report      ON employees(report_id);
CREATE INDEX IF NOT EXISTS idx_production_report     ON production(report_id);
CREATE INDEX IF NOT EXISTS idx_financials_report     ON financials(report_id);
CREATE INDEX IF NOT EXISTS idx_utilization_report    ON machine_utilization(report_id);
CREATE INDEX IF NOT EXISTS idx_challenges_report     ON challenges(report_id);

-- ────────────────────────────────────────────────
-- USERS  (admin + regular users)
-- ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT        NOT NULL,
  email        TEXT        NOT NULL UNIQUE,
  password     TEXT        NOT NULL,
  role         TEXT        NOT NULL DEFAULT 'user' CHECK (role IN ('admin','user')),
  created_at   TIMESTAMPTZ DEFAULT now()
);

-- ────────────────────────────────────────────────
-- Add submitted_by to reports
-- ────────────────────────────────────────────────
ALTER TABLE reports ADD COLUMN IF NOT EXISTS submitted_by UUID REFERENCES users(id);
ALTER TABLE reports ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','outgoing'));
