const db = require('../config/db');
const Report            = require('../entities/Report');
const Employee          = require('../entities/Employee');
const Production        = require('../entities/Production');
const Financial         = require('../entities/Financial');
const MachineUtilization = require('../entities/MachineUtilization');
const Challenge         = require('../entities/Challenge');

// ── Reports ──────────────────────────────────────────────
async function findAll() {
  const result = await db.query(`
    SELECT r.*, u.name AS submitted_by_name
    FROM reports r
    LEFT JOIN users u ON r.submitted_by = u.id
    ORDER BY r.created_at DESC
  `);
  return result.rows.map(row => Report.fromRow({ ...row }));
}

async function findById(id) {
  const result = await db.query(`
    SELECT r.*, u.name AS submitted_by_name
    FROM reports r
    LEFT JOIN users u ON r.submitted_by = u.id
    WHERE r.id = $1
  `, [id]);
  return Report.fromRow(result.rows[0]);
}

async function insertReport(client, { quarter, period_start, period_end, submitted_by }) {
  const result = await client.query(
    `INSERT INTO reports (quarter, period_start, period_end, submitted_by)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [quarter, period_start, period_end, submitted_by]
  );
  return Report.fromRow(result.rows[0]);
}

async function deleteById(id) {
  await db.query('DELETE FROM reports WHERE id = $1', [id]);
}

async function updateStatus(id, status) {
  await db.query(
    `UPDATE reports SET status = $1, updated_at = now() WHERE id = $2`,
    [status, id]
  );
}

// ── Employees ────────────────────────────────────────────
async function findEmployeesByReportId(reportId) {
  const result = await db.query(
    'SELECT * FROM employees WHERE report_id = $1 ORDER BY month', [reportId]
  );
  return Employee.fromRows(result.rows);
}

async function insertEmployee(client, reportId, row) {
  await client.query(
    `INSERT INTO employees (report_id, month, male, female, permanent, casual, youth, pwd)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [reportId, row.month, row.male, row.female, row.permanent, row.casual, row.youth, row.pwd]
  );
}

// ── Production ───────────────────────────────────────────
async function findProductionByReportId(reportId) {
  const result = await db.query(
    'SELECT * FROM production WHERE report_id = $1 ORDER BY month', [reportId]
  );
  return Production.fromRows(result.rows);
}

async function insertProduction(client, reportId, row) {
  await client.query(
    `INSERT INTO production (report_id, month, feed_type, volume_tonnes)
     VALUES ($1,$2,$3,$4)`,
    [reportId, row.month, row.feed_type, row.volume_tonnes]
  );
}

// ── Financials ───────────────────────────────────────────
async function findFinancialsByReportId(reportId) {
  const result = await db.query(
    'SELECT * FROM financials WHERE report_id = $1 ORDER BY month', [reportId]
  );
  return Financial.fromRows(result.rows);
}

async function insertFinancial(client, reportId, row) {
  await client.query(
    `INSERT INTO financials (report_id, month, feed_type, category, amount_rwf)
     VALUES ($1,$2,$3,$4,$5)`,
    [reportId, row.month, row.feed_type || null, row.category, row.amount_rwf]
  );
}

// ── Machine Utilization ──────────────────────────────────
async function findUtilizationByReportId(reportId) {
  const result = await db.query(
    'SELECT * FROM machine_utilization WHERE report_id = $1 ORDER BY month', [reportId]
  );
  return MachineUtilization.fromRows(result.rows);
}

async function insertUtilization(client, reportId, row) {
  await client.query(
    `INSERT INTO machine_utilization (report_id, month, capacity_tonnes, utilization_pct)
     VALUES ($1,$2,$3,$4)`,
    [reportId, row.month, row.capacity_tonnes, row.utilization_pct]
  );
}

// ── Challenges ───────────────────────────────────────────
async function findChallengesByReportId(reportId) {
  const result = await db.query(
    'SELECT * FROM challenges WHERE report_id = $1 ORDER BY sort_order', [reportId]
  );
  return Challenge.fromRows(result.rows);
}

async function insertChallenge(client, reportId, row, sortOrder) {
  await client.query(
    `INSERT INTO challenges (report_id, challenge, special_request, sort_order)
     VALUES ($1,$2,$3,$4)`,
    [reportId, row.challenge, row.special_request, sortOrder]
  );
}

module.exports = {
  findAll, findById, insertReport, deleteById, updateStatus,
  findEmployeesByReportId, insertEmployee,
  findProductionByReportId, insertProduction,
  findFinancialsByReportId, insertFinancial,
  findUtilizationByReportId, insertUtilization,
  findChallengesByReportId, insertChallenge,
};
