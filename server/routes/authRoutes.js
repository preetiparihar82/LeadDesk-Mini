const express = require('express');
const router = express.Router();
const { login, getMe, logout, changePassword } = require('../controllers/authController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { validateLogin } = require('../middleware/validatorMiddleware');

router.post('/login', validateLogin, login);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);
router.post('/change-password', protect, requireAdmin, changePassword);

module.exports = router;
