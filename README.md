# 🔬 PharmaTrace – IoT + Blockchain Medicine Tracking System

A complete working prototype for tracking medicines across the supply chain using IoT sensors, cloud backend, blockchain ledger, and web dashboard.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Demo Credentials](#demo-credentials)
- [Workflow](#workflow)

## 🎯 Project Overview

PharmaTrace enables secure, transparent tracking of pharmaceutical products from manufacturer to patient using:

- **IoT Sensors**: Real-time temperature, humidity, GPS, and pressure monitoring
- **Blockchain**: Immutable ledger for ownership transfers and FDA approvals
- **Cloud Backend**: RESTful API with MongoDB for live data storage
- **Web Dashboard**: Role-based interface for all stakeholders
- **AI Analytics**: Anomaly detection and spoilage risk prediction

## 🏗️ System Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│ IoT Sensors │────▶│ Backend API  │────▶│  Blockchain │
│  (Python)   │     │  (Node.js)   │     │  (Solidity) │
└─────────────┘     └──────────────┘     └─────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │   MongoDB    │
                    └──────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │   Frontend   │
                    │   (React)    │
                    └──────────────┘
```

## 🛠️ Tech Stack

- **IoT Simulator**: Python 3.8+
- **Backend**: Node.js + Express + MongoDB
- **Blockchain**: Solidity + Hardhat + Ethereum (Ganache/Mumbai)
- **Frontend**: React + Vite + Tailwind CSS
- **AI/ML**: Python + scikit-learn
- **QR Codes**: qrcode (Node.js) / qrcode (Python)

## 📁 Project Structure

```
pharmatrace/
├── backend/              # Node.js Express API
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/             # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   └── Login.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── blockchain/           # Smart Contracts
│   ├── contracts/
│   │   └── MedicineLedger.sol
│   ├── scripts/
│   │   └── deploy.js
│   ├── hardhat.config.js
│   └── package.json
│
├── iot-simulator/        # Python IoT Simulator
│   ├── simulator.py
│   └── requirements.txt
│
├── ai-model/             # AI Anomaly Detection
│   ├── anomaly_detector.py
│   └── requirements.txt
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- MongoDB (local or cloud Atlas)
- Ganache (for local blockchain) or MetaMask (for Mumbai testnet)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

Backend runs on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

### 3. Blockchain Setup

```bash
cd blockchain
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network ganache
```

Note: Update `hardhat.config.js` with your network configuration.

### 4. IoT Simulator Setup

```bash
cd iot-simulator
pip install -r requirements.txt
cp .env.example .env
# Edit .env with API_BASE_URL
python simulator.py
```

### 5. AI Model Setup (Optional)

```bash
cd ai-model
pip install -r requirements.txt
python anomaly_detector.py
```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Register Batch
```http
POST /registerBatch
Content-Type: application/json

{
  "batchId": "BATCH001",
  "manufacturer": "0x...",
  "metadata": "{...}"
}
```

#### 2. Log Sensor Data
```http
POST /logSensorData
Content-Type: application/json

{
  "batchId": "BATCH001",
  "temperature": 5.5,
  "humidity": 50.0,
  "gps": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "pressure": 1013.25
}
```

#### 3. Transfer Ownership
```http
POST /transferOwnership
Content-Type: application/json

{
  "batchId": "BATCH001",
  "from": "0x...",
  "to": "0x..."
}
```

#### 4. Verify QR Code
```http
GET /verifyQR?batchId=BATCH001
```

#### 5. Get Alerts
```http
GET /alert?batchId=BATCH001
```

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| FDA | fda@pharmatrace.com | any |
| Manufacturer | manufacturer@pharmatrace.com | any |
| Distributor | distributor@pharmatrace.com | any |
| Pharmacy | pharmacy@pharmatrace.com | any |

*Note: For demo purposes, any password works. In production, implement proper authentication.*

## 🔄 Workflow

1. **Manufacturer** creates a batch → generates QR code
2. **IoT Sensors** continuously monitor and send data to backend
3. **Backend** logs data to MongoDB and triggers alerts if violations occur
4. **FDA** approves batch on blockchain
5. **Ownership Transfer**: Manufacturer → Distributor → Pharmacy
6. **Patient** scans QR code to view full history (blockchain + sensor data)

## 📝 Smart Contract Functions

- `registerBatch(batchId, metadataJSON)` - Register new medicine batch
- `approveBatch(batchId)` - FDA approval (only FDA can call)
- `transferBatch(batchId, to)` - Transfer ownership
- `getBatchHistory(batchId)` - Get complete transfer history
- `getBatchInfo(batchId)` - Get batch details

## 🚨 Alert Triggers

- **Temperature Violation**: temp > 8°C OR < 2°C
- **GPS Jump**: Sudden location change (unauthorized movement)
- **Spoilage Risk**: AI model predicts high risk

## ✅ Implementation Status

- [x] Complete MongoDB models and database integration
- [x] Full blockchain integration in backend
- [x] QR code generation and scanning
- [x] Complete dashboard pages (batch creation, tracking map, blockchain viewer, alerts)
- [x] Email notification system
- [x] Patient scan page (public)
- [x] Postman API collection
- [x] Deployment guide

## 📦 Complete Feature List

### Backend API
- ✅ Register batch with blockchain integration
- ✅ Log sensor data with alert detection
- ✅ Transfer ownership (blockchain + DB)
- ✅ Approve batch (FDA only)
- ✅ Verify QR code (returns full history)
- ✅ Get alerts (filtered by severity)
- ✅ Get batches (filtered by owner/status)
- ✅ Get sensor data history
- ✅ GPS jump detection
- ✅ Temperature violation alerts
- ✅ Email notifications (console fallback)

### Frontend Dashboard
- ✅ Role-based login (FDA, Manufacturer, Distributor, Pharmacy)
- ✅ Batch creation with QR code generation
- ✅ Batch list view
- ✅ Live tracking map (GPS visualization)
- ✅ Blockchain ledger viewer
- ✅ Alerts page with real-time updates
- ✅ Patient scan page (public, no login)

### Blockchain
- ✅ Smart contract (MedicineLedger.sol)
- ✅ Batch registration on-chain
- ✅ FDA approval on-chain
- ✅ Ownership transfer on-chain
- ✅ Complete history tracking
- ✅ Web3.js integration in backend

### IoT Simulator
- ✅ Realistic sensor data generation
- ✅ Temperature, humidity, GPS, pressure
- ✅ Anomaly injection (10% chance)
- ✅ HTTP POST to backend
- ✅ Alert triggering

### AI Model
- ✅ Anomaly detection (IsolationForest)
- ✅ Spoilage risk prediction
- ✅ Ready for integration

## 📞 Support

For issues or questions, please check the code comments or create an issue.

---

**Status**: ✅ Foundation Complete - Ready for full implementation

#   - p h a r m a t r a c e  
 