const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  manufacturer: {
    type: String,
    required: true
  },
  currentOwner: {
    type: String,
    required: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  blockchainTxHash: {
    type: String,
    default: null
  },
  qrCode: {
    type: String, // Base64 QR code image
    default: null
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  approvedBy: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['CREATED', 'APPROVED', 'IN_TRANSIT', 'DELIVERED'],
    default: 'CREATED'
  }
});

module.exports = mongoose.model('Batch', batchSchema);

