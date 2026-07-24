const Admin = require('../models/Admin');

// @desc    Get all employees (Admin only)
// @route   GET /api/employees
// @access  Private (Admin)
exports.getEmployees = async (req, res, next) => {
  try {
    const employees = await Admin.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new employee (Admin only)
// @route   POST /api/employees
// @access  Private (Admin)
exports.createEmployee = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const existingUser = await Admin.findOne({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const userRole = role === 'admin' ? 'admin' : 'employee';

    const employee = await Admin.create({
      name,
      email: email.toLowerCase(),
      password,
      role: userRole,
    });

    res.status(201).json({
      success: true,
      message: 'Employee account created successfully.',
      data: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        createdAt: employee.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete employee (Admin only)
// @route   DELETE /api/employees/:id
// @access  Private (Admin)
exports.deleteEmployee = async (req, res, next) => {
  try {
    const targetId = parseInt(req.params.id, 10);

    if (targetId === req.admin.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own admin account.',
      });
    }

    const employee = await Admin.findByPk(targetId);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    await employee.destroy();

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
