# PharmaTrace - IoT + Blockchain Medicine Tracking System

A complete working prototype for tracking medicines across the supply chain using IoT sensors, cloud backend, blockchain ledger, and web dashboard.

## Table of Contents

- Project Overview
- System Architecture
- Tech Stack
- Project Structure
- Setup Instructions
- API Documentation
- Demo Credentials
- Workflow

## Project Overview

PharmaTrace enables secure, transparent tracking of pharmaceutical products from manufacturer to patient using:

- IoT Sensors: Real-time temperature, humidity, GPS, and pressure monitoring
- Blockchain: Immutable ledger for ownership transfers and FDA approvals
- Cloud Backend: RESTful API with MongoDB for live data storage
- Web Dashboard: Role-based interface for all stakeholders
- AI Analytics: Anomaly detection and spoilage risk prediction

## System Architecture

IoT Sensors (Python) sends data to Backend API (Node.js) which stores in MongoDB and records on Blockchain (Solidity). Frontend (React) displays all data to users.

## Tech Stack

- IoT Simulator: Python 3.8+
- Backend: Node.js + Express + MongoDB
- Blockchain: Solidity + Hardhat + Ethereum
- Frontend: React + Vite + Tailwind CSS
- AI/ML: Python + scikit-learn
- QR Codes: qrcode library

## Project Structure

pharmatrace/
- backend/ - Node.js Express API
- frontend/ - React + Vite + Tailwind
- blockchain/ - Smart Contracts (Solidity)
- iot-simulator/ - Python IoT Simulator
- ai-model/ - AI Anomaly Detection

## Setup Instructions

Prerequisites:
- Node.js 18+ and npm
- Python 3.8+
- MongoDB (local or cloud Atlas)
- Ganache for local blockchain or MetaMask for testnet

1. Backend Setup

cd backend
npm install
copy env.example .env
npm run dev

Backend runs on http://localhost:5000

2. Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on http://localhost:3000

3. Blockchain Setup

cd blockchain
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network ganache

4. IoT Simulator Setup

cd iot-simulator
pip install -r requirements.txt
copy env.example .env
python simulator.py

5. AI Model Setup (Optional)

cd ai-model
pip install -r requirements.txt
python anomaly_detector.py

## API Documentation

Base URL: http://localhost:5000/api

Endpoints:

1. Register Batch
POST /registerBatch
Body: batchId, manufacturer, metadata

2. Log Sensor Data
POST /logSensorData
Body: batchId, temperature, humidity, gps, pressure

3. Transfer Ownership
POST /transferOwnership
Body: batchId, from, to

4. Verify QR Code
GET /verifyQR?batchId=BATCH001

5. Get Alerts
GET /alert?batchId=BATCH001

## Demo Credentials

Role: FDA
Email: fda@pharmatrace.com
Password: any

Role: Manufacturer
Email: manufacturer@pharmatrace.com
Password: any

Role: Distributor
Email: distributor@pharmatrace.com
Password: any

Role: Pharmacy
Email: pharmacy@pharmatrace.com
Password: any

Note: For demo purposes, any password works. In production, implement proper authentication.

## Workflow

1. Manufacturer creates a batch and generates QR code
2. IoT Sensors continuously monitor and send data to backend
3. Backend logs data to MongoDB and triggers alerts if violations occur
4. FDA approves batch on blockchain
5. Ownership Transfer: Manufacturer to Distributor to Pharmacy
6. Patient scans QR code to view full history (blockchain + sensor data)

## Smart Contract Functions

- registerBatch(batchId, metadataJSON) - Register new medicine batch
- approveBatch(batchId) - FDA approval (only FDA can call)
- transferBatch(batchId, to) - Transfer ownership
- getBatchHistory(batchId) - Get complete transfer history
- getBatchInfo(batchId) - Get batch details

## Alert Triggers

- Temperature Violation: temp > 8°C OR < 2°C
- GPS Jump: Sudden location change (unauthorized movement)
- Spoilage Risk: AI model predicts high risk

## Implementation Status

Complete MongoDB models and database integration
Full blockchain integration in backend
QR code generation and scanning
Complete dashboard pages (batch creation, tracking map, blockchain viewer, alerts)
Email notification system
Patient scan page (public)
Postman API collection
Deployment guide

## Complete Feature List

Backend API:
- Register batch with blockchain integration
- Log sensor data with alert detection
- Transfer ownership (blockchain + DB)
- Approve batch (FDA only)
- Verify QR code (returns full history)
- Get alerts (filtered by severity)
- Get batches (filtered by owner/status)
- Get sensor data history
- GPS jump detection
- Temperature violation alerts
- Email notifications (console fallback)

Frontend Dashboard:
- Role-based login (FDA, Manufacturer, Distributor, Pharmacy)
- Batch creation with QR code generation
- Batch list view
- Live tracking map (GPS visualization)
- Blockchain ledger viewer
- Alerts page with real-time updates
- Patient scan page (public, no login)

Blockchain:
- Smart contract (MedicineLedger.sol)
- Batch registration on-chain
- FDA approval on-chain
- Ownership transfer on-chain
- Complete history tracking
- Web3.js integration in backend

IoT Simulator:
- Realistic sensor data generation
- Temperature, humidity, GPS, pressure
- Anomaly injection (10% chance)
- HTTP POST to backend
- Alert triggering

AI Model:
- Anomaly detection (IsolationForest)
- Spoilage risk prediction
- Ready for integration

## Support

For issues or questions, please check the code comments or create an issue.

Status: Foundation Complete - Ready for full implementation

#
