const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Lead = sequelize.define(
  'Lead',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Full name is required' },
        len: { args: [2, 100], msg: 'Name must be at least 2 characters long' },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Email address is required' },
        isEmail: { msg: 'Please enter a valid email address' },
      },
    },
    budget: {
      type: DataTypes.ENUM(
        'Under $1,000',
        '$1,000 - $5,000',
        '$5,000 - $10,000',
        '$10,000+',
        'Not Sure Yet'
      ),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Budget range is required' },
      },
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Message is required' },
      },
    },
    status: {
      type: DataTypes.ENUM('New', 'Contacted', 'Closed'),
      defaultValue: 'New',
    },
    // Outbound Calling & Assignment Fields
    source: {
      type: DataTypes.ENUM('website', 'imported'),
      defaultValue: 'website',
    },
    assignedToId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    assignedToName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    callNotes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    callStatus: {
      type: DataTypes.ENUM('Pending Call', 'Call Answered', 'Follow Up', 'Closed Deal', 'Not Interested'),
      defaultValue: 'Pending Call',
    },
  },
  {
    timestamps: true,
    tableName: 'leads',
  }
);

module.exports = Lead;
