const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Models
const Batch = require('./models/Batch');
const SensorData = require('./models/SensorData');
const Alert = require('./models/Alert');
const User = require('./models/User');

// Services
const blockchainService = require('./services/blockchain');
const qrService = require('./services/qrService');
const notificationService = require('./services/notificationService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pharmatrace';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'PharmaTrace API is running!', version: '1.0.0' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Register Batch Endpoint
app.post('/api/registerBatch', async (req, res) => {
  try {
    const { batchId, manufacturer, metadata } = req.body;
    
    if (!batchId || !manufacturer) {
      return res.status(400).json({ error: 'batchId and manufacturer are required' });
    }

    // Check if batch already exists
    const existingBatch = await Batch.findOne({ batchId });
    if (existingBatch) {
      return res.status(400).json({ error: 'Batch already exists' });
    }

    // Register on blockchain (if configured)
    let blockchainTxHash = null;
    try {
      const metadataJSON = JSON.stringify(metadata || {});
      const blockchainResult = await blockchainService.registerBatch(
        batchId,
        metadataJSON,
        manufacturer
      );
      blockchainTxHash = blockchainResult.txHash;
    } catch (blockchainError) {
      console.warn('⚠️ Blockchain registration failed (continuing with DB only):', blockchainError.message);
    }

    // Generate QR code
    const { qrCodeDataURL } = await qrService.generateQR(batchId, blockchainTxHash);

    // Store in MongoDB
    const batch = new Batch({
      batchId,
      manufacturer,
      currentOwner: manufacturer,
      metadata: metadata || {},
      blockchainTxHash,
      qrCode: qrCodeDataURL,
      status: 'CREATED'
    });

    await batch.save();

    res.json({
      success: true,
      message: 'Batch registered successfully',
      batch: {
        batchId: batch.batchId,
        manufacturer: batch.manufacturer,
        blockchainTxHash: batch.blockchainTxHash,
        qrCode: batch.qrCode,
        createdAt: batch.createdAt
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Register batch error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Log Sensor Data Endpoint
app.post('/api/logSensorData', async (req, res) => {
  try {
    const { batchId, temperature, humidity, gps, pressure } = req.body;
    
    if (!batchId) {
      return res.status(400).json({ error: 'batchId is required' });
    }

    // Verify batch exists
    const batch = await Batch.findOne({ batchId });
    if (!batch) {
      return res.status(404).json({ error: 'Batch not found' });
    }

    // Check for GPS jumps (compare with last reading)
    const lastReading = await SensorData.findOne({ batchId })
      .sort({ timestamp: -1 })
      .limit(1);

    const alerts = [];
    let hasAlert = false;
    let alertType = null;

    // Temperature violation check
    if (temperature > 8 || temperature < 2) {
      hasAlert = true;
      alertType = 'TEMPERATURE_VIOLATION';
      alerts.push({
        type: 'TEMPERATURE_VIOLATION',
        message: `Temperature out of safe range: ${temperature}°C`,
        severity: temperature > 10 || temperature < 0 ? 'CRITICAL' : 'HIGH'
      });
    }

    // GPS jump detection (if last reading exists)
    if (lastReading && gps && gps.latitude && gps.longitude) {
      const distance = calculateDistance(
        lastReading.gps.latitude,
        lastReading.gps.longitude,
        gps.latitude,
        gps.longitude
      );

      // If GPS changed by more than 100km in 5 seconds, it's suspicious
      if (distance > 100) {
        hasAlert = true;
        alertType = 'GPS_JUMP';
        alerts.push({
          type: 'GPS_JUMP',
          message: `Sudden GPS location change detected: ${distance.toFixed(2)}km`,
          severity: 'HIGH'
        });
      }
    }

    // Store sensor data
    const sensorData = new SensorData({
      batchId,
      temperature,
      humidity,
      pressure,
      gps: {
        latitude: gps?.latitude || 0,
        longitude: gps?.longitude || 0
      },
      hasAlert,
      alertType
    });

    await sensorData.save();

    // Create alerts in database
    if (alerts.length > 0) {
      for (const alert of alerts) {
        const alertDoc = new Alert({
          batchId,
          type: alert.type,
          severity: alert.severity,
          message: alert.message,
          details: {
            temperature,
            humidity,
            pressure,
            gps
          }
        });
        await alertDoc.save();

        // Send notification
        await notificationService.sendAlert(
          batchId,
          alert.type,
          alert.message,
          alert.severity
        );
      }
    }

    res.json({
      success: true,
      message: 'Sensor data logged',
      batchId,
      alerts,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Log sensor data error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Transfer Ownership Endpoint
app.post('/api/transferOwnership', async (req, res) => {
  try {
    const { batchId, from, to } = req.body;

    if (!batchId || !from || !to) {
      return res.status(400).json({ error: 'batchId, from, and to are required' });
    }

    const batch = await Batch.findOne({ batchId });
    if (!batch) {
      return res.status(404).json({ error: 'Batch not found' });
    }

    if (batch.currentOwner.toLowerCase() !== from.toLowerCase()) {
      return res.status(403).json({ error: 'Not the current owner' });
    }

    if (!batch.isApproved) {
      return res.status(400).json({ error: 'Batch must be FDA approved before transfer' });
    }

    // Transfer on blockchain
    let blockchainTxHash = null;
    try {
      const blockchainResult = await blockchainService.transferBatch(batchId, from, to);
      blockchainTxHash = blockchainResult.txHash;
    } catch (blockchainError) {
      console.warn('⚠️ Blockchain transfer failed:', blockchainError.message);
    }

    // Update in database
    batch.currentOwner = to;
    batch.lastUpdated = new Date();
    batch.status = 'IN_TRANSIT';
    await batch.save();

    res.json({
      success: true,
      message: 'Ownership transferred successfully',
      batch: {
        batchId: batch.batchId,
        previousOwner: from,
        newOwner: to,
        blockchainTxHash
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Transfer ownership error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Verify QR Code Endpoint
app.get('/api/verifyQR', async (req, res) => {
  try {
    const { batchId } = req.query;

    if (!batchId) {
      return res.status(400).json({ error: 'batchId is required' });
    }

    const batch = await Batch.findOne({ batchId });
    if (!batch) {
      return res.status(404).json({ error: 'Batch not found' });
    }

    // Get blockchain history
    let blockchainHistory = [];
    let blockchainInfo = null;
    try {
      blockchainHistory = await blockchainService.getBatchHistory(batchId);
      blockchainInfo = await blockchainService.getBatchInfo(batchId);
    } catch (blockchainError) {
      console.warn('⚠️ Blockchain query failed:', blockchainError.message);
    }

    // Get sensor data history
    const sensorData = await SensorData.find({ batchId })
      .sort({ timestamp: -1 })
      .limit(100);

    // Get alerts
    const alerts = await Alert.find({ batchId, isResolved: false })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      batch: {
        batchId: batch.batchId,
        manufacturer: batch.manufacturer,
        currentOwner: batch.currentOwner,
        status: batch.status,
        isApproved: batch.isApproved,
        createdAt: batch.createdAt,
        blockchainTxHash: batch.blockchainTxHash
      },
      blockchain: {
        history: blockchainHistory,
        info: blockchainInfo
      },
      sensorData: sensorData.map(d => ({
        temperature: d.temperature,
        humidity: d.humidity,
        pressure: d.pressure,
        gps: d.gps,
        timestamp: d.timestamp,
        hasAlert: d.hasAlert
      })),
      alerts: alerts.map(a => ({
        type: a.type,
        severity: a.severity,
        message: a.message,
        createdAt: a.createdAt
      })),
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Verify QR error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Alerts Endpoint
app.get('/api/alert', async (req, res) => {
  try {
    const { batchId } = req.query;

    const query = batchId ? { batchId, isResolved: false } : { isResolved: false };
    const alerts = await Alert.find(query)
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      alerts: alerts.map(a => ({
        id: a._id,
        batchId: a.batchId,
        type: a.type,
        severity: a.severity,
        message: a.message,
        details: a.details,
        createdAt: a.createdAt
      })),
      count: alerts.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Batch List
app.get('/api/batches', async (req, res) => {
  try {
    const { owner, status } = req.query;
    const query = {};

    if (owner) {
      query.currentOwner = owner;
    }
    if (status) {
      query.status = status;
    }

    const batches = await Batch.find(query)
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      success: true,
      batches: batches.map(b => ({
        batchId: b.batchId,
        manufacturer: b.manufacturer,
        currentOwner: b.currentOwner,
        status: b.status,
        isApproved: b.isApproved,
        createdAt: b.createdAt
      })),
      count: batches.length
    });
  } catch (error) {
    console.error('Get batches error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Approve Batch (FDA only)
app.post('/api/approveBatch', async (req, res) => {
  try {
    const { batchId, fdaAddress } = req.body;

    if (!batchId || !fdaAddress) {
      return res.status(400).json({ error: 'batchId and fdaAddress are required' });
    }

    const batch = await Batch.findOne({ batchId });
    if (!batch) {
      return res.status(404).json({ error: 'Batch not found' });
    }

    if (batch.isApproved) {
      return res.status(400).json({ error: 'Batch already approved' });
    }

    // Approve on blockchain
    let blockchainTxHash = null;
    try {
      const blockchainResult = await blockchainService.approveBatch(batchId, fdaAddress);
      blockchainTxHash = blockchainResult.txHash;
    } catch (blockchainError) {
      console.warn('⚠️ Blockchain approval failed:', blockchainError.message);
    }

    // Update in database
    batch.isApproved = true;
    batch.approvedBy = fdaAddress;
    batch.status = 'APPROVED';
    batch.lastUpdated = new Date();
    await batch.save();

    res.json({
      success: true,
      message: 'Batch approved successfully',
      batch: {
        batchId: batch.batchId,
        isApproved: true,
        approvedBy: fdaAddress,
        blockchainTxHash
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Approve batch error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get Sensor Data for a Batch
app.get('/api/sensorData', async (req, res) => {
  try {
    const { batchId, limit = 100 } = req.query;

    if (!batchId) {
      return res.status(400).json({ error: 'batchId is required' });
    }

    const sensorData = await SensorData.find({ batchId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      batchId,
      sensorData: sensorData.map(d => ({
        temperature: d.temperature,
        humidity: d.humidity,
        pressure: d.pressure,
        gps: d.gps,
        timestamp: d.timestamp,
        hasAlert: d.hasAlert,
        alertType: d.alertType
      })),
      count: sensorData.length
    });
  } catch (error) {
    console.error('Get sensor data error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Helper function to calculate distance between two GPS coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
});
