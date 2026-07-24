const express = require('express');
const router = express.Router();
const {
  createLead,
  getLeads,
  getLeadById,
  updateLeadStatus,
  assignLeads,
  updateCallNotes,
} = require('../controllers/leadController');
const { bulkUploadLeads } = require('../controllers/bulkUploadController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { validateLead } = require('../middleware/validatorMiddleware');

// Public route for submitting inquiries
router.post('/', validateLead, createLead);

// Protected routes for Admin & Employees
router.get('/', protect, getLeads);
router.get('/:id', protect, getLeadById);
router.patch('/:id/status', protect, updateLeadStatus);
router.patch('/:id/call-notes', protect, updateCallNotes);

// Protected Admin-only routes
router.patch('/assign', protect, requireAdmin, assignLeads);
router.post('/upload', protect, requireAdmin, bulkUploadLeads);

module.exports = router;
