const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: ['TEMPERATURE_VIOLATION', 'GPS_JUMP', 'SPOILAGE_RISK'],
    required: true
  },
  severity: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    default: 'MEDIUM'
  },
  message: {
    type: String,
    required: true
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  isResolved: {
    type: Boolean,
    default: false
  },
  resolvedAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  notified: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Alert', alertSchema);

