const { Op } = require('sequelize');
const Lead = require('../models/Lead');
const Admin = require('../models/Admin');

// @desc    Create a new lead (Public Inbound Website Form)
// @route   POST /api/leads
// @access  Public
exports.createLead = async (req, res, next) => {
  try {
    const { name, email, budget, message } = req.body;

    const lead = await Lead.create({
      name,
      email,
      budget,
      message,
      status: 'New',
      source: 'website',
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your inquiry has been submitted successfully.',
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all leads with search, source filter, employee assignment, and metrics (Private)
// @route   GET /api/leads
// @access  Private
exports.getLeads = async (req, res, next) => {
  try {
    const { search, status, source, assignedToId, callStatus } = req.query;

    const whereClause = {};

    // Source filter ('website' vs 'imported')
    if (source && ['website', 'imported'].includes(source)) {
      whereClause.source = source;
    }

    // Filter by pipeline status if provided
    if (status && ['New', 'Contacted', 'Closed'].includes(status)) {
      whereClause.status = status;
    }

    // Filter by call status if provided
    if (callStatus && ['Pending Call', 'Call Answered', 'Follow Up', 'Closed Deal', 'Not Interested'].includes(callStatus)) {
      whereClause.callStatus = callStatus;
    }

    // Filter by assigned employee if specified (or if Employee role is requesting)
    if (assignedToId) {
      whereClause.assignedToId = parseInt(assignedToId, 10);
    } else if (req.admin.role === 'employee' && source === 'imported') {
      // Employees only see imported leads assigned to them by default
      whereClause.assignedToId = req.admin.id;
    }

    // Search by name or email
    if (search && search.trim() !== '') {
      const searchPattern = `%${search.trim()}%`;
      whereClause[Op.or] = [
        { name: { [Op.like]: searchPattern } },
        { email: { [Op.like]: searchPattern } },
      ];
    }

    const leads = await Lead.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
    });

    // Calculate dynamic stats for current filtered scope
    const statsWhere = source ? { source } : {};
    if (req.admin.role === 'employee' && source === 'imported') {
      statsWhere.assignedToId = req.admin.id;
    }

    const totalLeads = await Lead.count({ where: statsWhere });
    const newLeads = await Lead.count({ where: { ...statsWhere, status: 'New' } });
    const contactedLeads = await Lead.count({ where: { ...statsWhere, status: 'Contacted' } });
    const closedLeads = await Lead.count({ where: { ...statsWhere, status: 'Closed' } });

    res.status(200).json({
      success: true,
      count: leads.length,
      stats: {
        totalLeads,
        newLeads,
        contactedLeads,
        closedLeads,
      },
      data: leads,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single lead by ID (Private)
// @route   GET /api/leads/:id
// @access  Private
exports.getLeadById = async (req, res, next) => {
  try {
    const lead = await Lead.findByPk(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.status(200).json({
      success: true,
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update lead pipeline status (Private)
// @route   PATCH /api/leads/:id/status
// @access  Private
exports.updateLeadStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['New', 'Contacted', 'Closed'];

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Status must be one of: New, Contacted, Closed.',
      });
    }

    const lead = await Lead.findByPk(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    lead.status = status;
    await lead.save();

    res.status(200).json({
      success: true,
      message: `Lead status updated to ${status}`,
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Assign leads to Employee by ID array or ID Range (Admin only)
// @route   PATCH /api/leads/assign
// @access  Private (Admin)
exports.assignLeads = async (req, res, next) => {
  try {
    const { leadIds, startId, endId, employeeId } = req.body;

    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: 'Please select an employee to assign leads to.',
      });
    }

    const employee = await Admin.findByPk(employeeId);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Assigned employee account not found.',
      });
    }

    let whereClause = {};

    if (startId !== undefined && endId !== undefined) {
      const sId = parseInt(startId, 10);
      const eId = parseInt(endId, 10);
      whereClause.id = { [Op.between]: [Math.min(sId, eId), Math.max(sId, eId)] };
    } else if (Array.isArray(leadIds) && leadIds.length > 0) {
      whereClause.id = { [Op.in]: leadIds };
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please provide either a leadIds array or a startId & endId range.',
      });
    }

    const [updatedCount] = await Lead.update(
      {
        assignedToId: employee.id,
        assignedToName: employee.name,
      },
      { where: whereClause }
    );

    res.status(200).json({
      success: true,
      message: `Successfully assigned ${updatedCount} leads to ${employee.name}.`,
      count: updatedCount,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Call Notes & Call Status (Private)
// @route   PATCH /api/leads/:id/call-notes
// @access  Private
exports.updateCallNotes = async (req, res, next) => {
  try {
    const { callNotes, callStatus } = req.body;

    const allowedCallStatuses = [
      'Pending Call',
      'Call Answered',
      'Follow Up',
      'Closed Deal',
      'Not Interested',
    ];

    const lead = await Lead.findByPk(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    if (callNotes !== undefined) {
      lead.callNotes = callNotes;
    }

    if (callStatus && allowedCallStatuses.includes(callStatus)) {
      lead.callStatus = callStatus;
      // Sync pipeline status if deal is closed
      if (callStatus === 'Closed Deal') {
        lead.status = 'Closed';
      } else if (callStatus === 'Call Answered' || callStatus === 'Follow Up') {
        lead.status = 'Contacted';
      }
    }

    await lead.save();

    res.status(200).json({
      success: true,
      message: 'Call notes & status updated successfully.',
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};
