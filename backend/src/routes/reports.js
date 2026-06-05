const express = require('express');
const router  = express.Router();
const reportController = require('../controllers/reportController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

// User: submit a report
router.post('/',        requireAuth,  reportController.create);

// Admin only: list all, view one, delete, update status
router.get('/',         requireAdmin, reportController.getAll);
router.get('/:id',      requireAdmin, reportController.getOne);
router.delete('/:id',   requireAdmin, reportController.remove);
router.patch('/:id/status', requireAdmin, reportController.updateStatus);

module.exports = router;
