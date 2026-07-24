const Lead = require('../models/Lead');

// @desc    Bulk Upload Leads (Admin only)
// @route   POST /api/leads/upload
// @access  Private (Admin)
exports.bulkUploadLeads = async (req, res, next) => {
  try {
    const { leads } = req.body;

    if (!leads || !Array.isArray(leads) || leads.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No lead data provided. Please provide an array of lead records.',
      });
    }

    const validLeads = [];
    const invalidRows = [];

    const allowedBudgets = [
      'Under $1,000',
      '$1,000 - $5,000',
      '$5,000 - $10,000',
      '$10,000+',
      'Not Sure Yet',
    ];

    const allowedStatuses = ['New', 'Contacted', 'Closed'];

    leads.forEach((row, index) => {
      const name = row.name || row.Name || row['Full Name'];
      const email = row.email || row.Email || row['Email Address'];
      const budget = row.budget || row.Budget || 'Not Sure Yet';
      const message = row.message || row.Message || row['Project Details'] || 'Imported via CSV lead batch.';
      const status = row.status || row.Status || 'New';

      if (!name || name.trim().length < 2) {
        invalidRows.push({ row: index + 1, reason: 'Invalid or missing name' });
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.trim())) {
        invalidRows.push({ row: index + 1, reason: 'Invalid or missing email address' });
        return;
      }

      const sanitizedBudget = allowedBudgets.includes(budget.trim()) ? budget.trim() : 'Not Sure Yet';
      const sanitizedStatus = allowedStatuses.includes(status.trim()) ? status.trim() : 'New';

      validLeads.push({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        budget: sanitizedBudget,
        message: message.trim(),
        status: sanitizedStatus,
        source: 'imported', // Outbound calling lead
        callStatus: 'Pending Call',
      });
    });

    if (validLeads.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid lead records found in the uploaded file.',
        invalidRows,
      });
    }

    // Bulk insert into database
    const createdLeads = await Lead.bulkCreate(validLeads);

    res.status(201).json({
      success: true,
      message: `Successfully imported ${createdLeads.length} leads into the database for outbound calling.`,
      count: createdLeads.length,
      invalidCount: invalidRows.length,
      invalidRows,
      data: createdLeads,
    });
  } catch (error) {
    next(error);
  }
};
