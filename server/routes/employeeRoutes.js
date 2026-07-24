const express = require('express');
const router = express.Router();
const {
  getEmployees,
  createEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

router.use(protect);
router.use(requireAdmin);

router.get('/', getEmployees);
router.post('/', createEmployee);
router.delete('/:id', deleteEmployee);

module.exports = router;
