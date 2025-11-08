# 🚀 PharmaTrace Deployment Guide

## Quick Start

### 1. Prerequisites

Ensure you have installed:
- **Node.js** 18+ (`node --version`)
- **Python** 3.8+ (`python --version`)
- **MongoDB** (local or cloud Atlas)
- **npm** or **yarn**

### 2. Environment Setup

#### Backend Environment
```bash
cd backend
cp env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmatrace
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmatrace

# Blockchain (Optional - for full blockchain integration)
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x...
PRIVATE_KEY=your_private_key_here

# Email Notifications (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
ALERT_EMAIL=alerts@pharmatrace.com
```

#### IoT Simulator Environment
```bash
cd iot-simulator
cp env.example .env
```

Edit `iot-simulator/.env`:
```env
API_BASE_URL=http://localhost:5000/api
BATCH_ID=BATCH001
```

### 3. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

#### Blockchain
```bash
cd blockchain
npm install
```

#### IoT Simulator
```bash
cd iot-simulator
pip install -r requirements.txt
```

### 4. Start Services

#### Terminal 1: MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud) - no local setup needed
```

#### Terminal 2: Backend
```bash
cd backend
npm run dev
```
✅ Backend should be running on `http://localhost:5000`

#### Terminal 3: Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend should be running on `http://localhost:3000`

#### Terminal 4: IoT Simulator (Optional)
```bash
cd iot-simulator
python simulator.py
```

### 5. Blockchain Deployment (Optional)

#### Using Ganache (Local)
1. Install and start Ganache
2. Deploy contract:
```bash
cd blockchain
npx hardhat compile
npx hardhat run scripts/deploy.js --network ganache
```
3. Copy the deployed contract address to `backend/.env`

#### Using Polygon Mumbai (Testnet)
1. Get testnet MATIC from faucet
2. Update `hardhat.config.js` with your RPC URL and private key
3. Deploy:
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network mumbai
```

## Testing the System

### 1. Test API Endpoints

Use the Postman collection in `postman/PharmaTrace_API.postman_collection.json` or use curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Register a batch
curl -X POST http://localhost:5000/api/registerBatch \
  -H "Content-Type: application/json" \
  -d '{"batchId":"TEST001","manufacturer":"0x123","metadata":{"productName":"Vaccine XYZ"}}'

# Log sensor data
curl -X POST http://localhost:5000/api/logSensorData \
  -H "Content-Type: application/json" \
  -d '{"batchId":"TEST001","temperature":5.5,"humidity":50,"gps":{"latitude":40.7128,"longitude":-74.0060},"pressure":1013}'
```

### 2. Test Frontend

1. Open `http://localhost:3000`
2. Login with demo credentials:
   - FDA: `fda@pharmatrace.com`
   - Manufacturer: `manufacturer@pharmatrace.com`
3. Create a batch, view tracking, check blockchain ledger

### 3. Test Patient Scan Page

1. Open `http://localhost:3000/scan`
2. Enter a batch ID to verify medicine authenticity

## Production Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Set environment variables in your hosting platform
2. Deploy:
```bash
cd backend
git push heroku main  # or your deployment command
```

### Frontend Deployment (Vercel/Netlify)

1. Update API URL in `frontend/src/components/*.jsx` to production URL
2. Deploy:
```bash
cd frontend
npm run build
# Upload dist/ folder or connect to Vercel/Netlify
```

### MongoDB Atlas (Cloud)

1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

### Blockchain Deployment

- **Mainnet**: Deploy to Ethereum/Polygon mainnet (requires real tokens)
- **Testnet**: Use Mumbai/Polygon Mumbai for testing
- **Local**: Use Hardhat Network for development

## Troubleshooting

### MongoDB Connection Issues
- Check if MongoDB is running: `mongosh` or check MongoDB Compass
- Verify connection string in `.env`
- Check firewall settings

### Blockchain Connection Issues
- Verify Ganache is running (if using local)
- Check RPC URL in `.env`
- Ensure contract is deployed and address is correct

### Frontend Not Loading
- Check if backend is running
- Verify API URL in frontend components
- Check browser console for errors

### IoT Simulator Not Sending Data
- Verify backend is running
- Check API_BASE_URL in `iot-simulator/.env`
- Ensure batch exists before sending sensor data

## System Architecture

```
┌─────────────┐
│   Frontend  │ (React - Port 3000)
│  (React)    │
└──────┬──────┘
       │ HTTP
       ▼
┌─────────────┐
│   Backend   │ (Node.js - Port 5000)
│  (Express)  │
└──────┬──────┘
       │
       ├──► MongoDB (Port 27017)
       │
       └──► Blockchain (Web3 - Port 8545)
       
┌─────────────┐
│ IoT Sim     │ (Python)
│  (Python)   │
└──────┬──────┘
       │ HTTP POST
       ▼
┌─────────────┐
│   Backend   │
└─────────────┘
```

## Next Steps

1. ✅ Set up MongoDB (local or Atlas)
2. ✅ Configure environment variables
3. ✅ Start backend and frontend
4. ✅ Deploy smart contract (optional)
5. ✅ Run IoT simulator
6. ✅ Test all features

For issues, check the logs in each terminal window.

