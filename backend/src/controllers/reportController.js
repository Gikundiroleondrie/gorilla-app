const reportService = require('../services/reportService');

async function getAll(req, res) {
  try {
    const reports = await reportService.getAllReports();
    res.json(reports);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function getOne(req, res) {
  try {
    const report = await reportService.getReportById(req.params.id);
    res.json(report);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function create(req, res) {
  try {
    const result = await reportService.createReport(req.body, req.user.id);
    res.status(201).json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const result = await reportService.deleteReport(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

async function updateStatus(req, res) {
  try {
    const { status } = req.body;
    const result = await reportService.updateReportStatus(req.params.id, status);
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { getAll, getOne, create, remove, updateStatus };
