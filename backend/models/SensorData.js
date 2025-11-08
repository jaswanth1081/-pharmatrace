const mongoose = require('mongoose');

const sensorDataSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
    index: true
  },
  temperature: {
    type: Number,
    required: true
  },
  humidity: {
    type: Number,
    required: true
  },
  pressure: {
    type: Number,
    required: true
  },
  gps: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    }
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  hasAlert: {
    type: Boolean,
    default: false
  },
  alertType: {
    type: String,
    enum: ['TEMPERATURE_VIOLATION', 'GPS_JUMP', 'SPOILAGE_RISK', null],
    default: null
  }
});

// Index for efficient queries
sensorDataSchema.index({ batchId: 1, timestamp: -1 });

module.exports = mongoose.model('SensorData', sensorDataSchema);

