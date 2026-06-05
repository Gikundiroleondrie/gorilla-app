const db   = require('../config/db');
const repo = require('../repositories/reportRepository');

async function getAllReports() {
  const reports = await repo.findAll();
  return reports.map(r => r.toJSON());
}

async function getReportById(id) {
  const report = await repo.findById(id);
  if (!report) {
    const err = new Error('Report not found');
    err.status = 404;
    throw err;
  }

  const [employees, production, financials, machine_utilization, challenges] = await Promise.all([
    repo.findEmployeesByReportId(id),
    repo.findProductionByReportId(id),
    repo.findFinancialsByReportId(id),
    repo.findUtilizationByReportId(id),
    repo.findChallengesByReportId(id),
  ]);

  return {
    ...report.toJSON(),
    employees:          employees.map(e => e.toJSON()),
    production:         production.map(p => p.toJSON()),
    financials:         financials.map(f => f.toJSON()),
    machineUtilization: machine_utilization.map(m => m.toJSON()),
    challenges:         challenges.map(c => c.toJSON()),
  };
}

async function createReport(payload, userId) {
  const {
    quarter, period_start, period_end,
    employees = [], production = [],
    financials = [], machine_utilization = [],
    challenges = []
  } = payload;

  const client = await db.connect();
  try {
    await client.query('BEGIN');

    const report   = await repo.insertReport(client, { quarter, period_start, period_end, submitted_by: userId });
    const reportId = report.id;

    for (const row of employees)           await repo.insertEmployee(client, reportId, row);
    for (const row of production)          await repo.insertProduction(client, reportId, row);
    for (const row of financials)          await repo.insertFinancial(client, reportId, row);
    for (const row of machine_utilization) await repo.insertUtilization(client, reportId, row);
    for (let i = 0; i < challenges.length; i++) {
      await repo.insertChallenge(client, reportId, challenges[i], i);
    }

    await client.query('COMMIT');
    return { id: reportId, quarter, message: 'Report submitted successfully.' };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function deleteReport(id) {
  const report = await repo.findById(id);
  if (!report) {
    const err = new Error('Report not found');
    err.status = 404;
    throw err;
  }
  await repo.deleteById(id);
  return { message: 'Report deleted.' };
}

async function updateReportStatus(id, status) {
  const allowed = ['pending', 'approved', 'outgoing'];
  if (!allowed.includes(status)) {
    const err = new Error(`Invalid status. Must be one of: ${allowed.join(', ')}`);
    err.status = 400;
    throw err;
  }
  const report = await repo.findById(id);
  if (!report) {
    const err = new Error('Report not found');
    err.status = 404;
    throw err;
  }
  await repo.updateStatus(id, status);
  return { message: `Report marked as ${status}.`, status };
}

module.exports = { getAllReports, getReportById, createReport, deleteReport, updateReportStatus };
