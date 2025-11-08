# 🚀 How to Run PharmaTrace - Step by Step Guide

## Prerequisites Check

Before starting, make sure you have:

```bash
# Check Node.js (should be 18+)
node --version

# Check npm
npm --version

# Check Python (should be 3.8+)
python --version

# Check if MongoDB is installed (optional - can use cloud Atlas instead)
mongod --version
```

## Step-by-Step Setup

### Step 1: Install Dependencies

#### Backend Dependencies
```bash
cd backend
npm install
```

#### Frontend Dependencies
```bash
cd frontend
npm install
```

#### Blockchain Dependencies
```bash
cd blockchain
npm install
```

#### IoT Simulator Dependencies
```bash
cd iot-simulator
pip install -r requirements.txt
```

---

### Step 2: Configure Environment Variables

#### Backend Configuration
```bash
cd backend
# Copy the example env file
copy env.example .env
# On Linux/Mac: cp env.example .env
```

Edit `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmatrace
# Or use MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmatrace

# Blockchain (Optional - leave empty if not using blockchain)
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=

# Email (Optional - leave empty for console notifications only)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
ALERT_EMAIL=
```

#### IoT Simulator Configuration
```bash
cd iot-simulator
# Copy the example env file
copy env.example .env
# On Linux/Mac: cp env.example .env
```

Edit `iot-simulator/.env` file:
```env
API_BASE_URL=http://localhost:5000/api
BATCH_ID=BATCH001
```

---

### Step 3: Start MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB service
# On Windows (if installed as service):
net start MongoDB

# On Linux/Mac:
mongod
# or
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud) - Recommended**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `MONGODB_URI` in `backend/.env`

**Option C: Docker MongoDB**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

---

### Step 4: Start the Backend Server

Open a **new terminal** and run:

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api
```

**If MongoDB connection fails:**
- Check if MongoDB is running
- Verify the connection string in `.env`
- Try: `mongosh` to test MongoDB connection

---

### Step 5: Start the Frontend

Open a **new terminal** and run:

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**Open your browser** and go to: http://localhost:3000

---

### Step 6: (Optional) Run IoT Simulator

Open a **new terminal** and run:

```bash
cd iot-simulator
python simulator.py
```

You should see:
```
============================================================
🔬 PharmaTrace IoT Sensor Simulator
============================================================
Batch ID: BATCH001
API URL: http://localhost:5000/api
Interval: 5 seconds
============================================================

Starting simulation... (Press Ctrl+C to stop)

✅ [16:30:15] Data sent: Temp=5.5°C, GPS=(40.7128, -74.0060)
```

**Note:** Make sure a batch exists first (create one from the dashboard) before running the simulator.

---

### Step 7: (Optional) Deploy Blockchain Contract

If you want full blockchain functionality:

#### Option A: Using Ganache (Local)
1. Download and install Ganache from https://trufflesuite.com/ganache/
2. Start Ganache
3. Copy one of the account private keys
4. Deploy contract:

```bash
cd blockchain
npx hardhat compile
npx hardhat run scripts/deploy.js --network ganache
```

5. Copy the deployed contract address
6. Update `backend/.env`:
   ```
   CONTRACT_ADDRESS=0x...
   PRIVATE_KEY=<private_key_from_ganache>
   BLOCKCHAIN_RPC_URL=http://127.0.0.1:7545
   ```

#### Option B: Using Hardhat Network (Simplest)
```bash
cd blockchain
npx hardhat node  # Start local blockchain
# In another terminal:
npx hardhat run scripts/deploy.js --network localhost
```

---

## 🎯 Quick Start (All-in-One)

If you want to start everything quickly:

### Terminal 1: Backend
```bash
cd backend
npm install
npm run dev
```

### Terminal 2: Frontend
```bash
cd frontend
npm install
npm run dev
```

### Terminal 3: IoT Simulator (Optional)
```bash
cd iot-simulator
pip install -r requirements.txt
python simulator.py
```

---

## ✅ Testing the System

### 1. Test Backend API

Open browser or use curl:
```
http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "OK",
  "timestamp": "2025-01-01T12:00:00.000Z",
  "mongodb": "connected"
}
```

### 2. Test Frontend

1. Open http://localhost:3000
2. Login with:
   - Email: `fda@pharmatrace.com`
   - Password: `any` (any password works for demo)
   - Role: `FDA`
3. You should see the dashboard

### 3. Create a Batch

1. Click on "Create Batch" tab
2. Fill in:
   - Batch ID: `BATCH001`
   - Product Name: `Vaccine XYZ`
   - Quantity: `1000`
3. Click "Create Batch"
4. You should see a QR code generated

### 4. Test IoT Simulator

1. Make sure a batch exists (e.g., BATCH001)
2. Run the IoT simulator
3. Check the backend terminal for sensor data logs
4. Check the Alerts page for any violations

### 5. Test Patient Scan Page

1. Go to http://localhost:3000/scan
2. Enter a batch ID (e.g., `BATCH001`)
3. Click "Verify"
4. You should see the batch information and history

---

## 🔧 Troubleshooting

### Backend won't start
- **Error: "MongoDB connection error"**
  - Check if MongoDB is running: `mongosh` or check MongoDB Compass
  - Verify `MONGODB_URI` in `.env`
  - Try: `mongod` to start MongoDB

- **Error: "Port 5000 already in use"**
  - Change PORT in `backend/.env` to another port (e.g., 5001)
  - Or kill the process using port 5000:
    ```bash
    # Windows
    netstat -ano | findstr :5000
    taskkill /PID <PID> /F
    
    # Linux/Mac
    lsof -ti:5000 | xargs kill
    ```

### Frontend won't start
- **Error: "Port 3000 already in use"**
  - Change port in `frontend/vite.config.js`
  - Or kill the process using port 3000

- **Error: "Cannot find module"**
  - Delete `node_modules` and `package-lock.json`
  - Run `npm install` again

### IoT Simulator errors
- **Error: "Connection refused"**
  - Make sure backend is running on port 5000
  - Check `API_BASE_URL` in `iot-simulator/.env`

- **Error: "No module named 'requests'"**
  - Run: `pip install -r requirements.txt`
  - Or: `pip3 install -r requirements.txt`

### Blockchain errors
- **Error: "Contract not initialized"**
  - This is OK if you're running in DB-only mode
  - The system will work without blockchain
  - To enable blockchain, deploy the contract first

---

## 📋 Verification Checklist

- [ ] MongoDB is running (or Atlas connection working)
- [ ] Backend is running on http://localhost:5000
- [ ] Frontend is running on http://localhost:3000
- [ ] Can access http://localhost:5000/api/health
- [ ] Can login to frontend dashboard
- [ ] Can create a batch
- [ ] IoT simulator is sending data (optional)
- [ ] Patient scan page works (optional)

---

## 🎓 Next Steps After Running

1. **Create a batch** from the dashboard
2. **Run IoT simulator** to send sensor data
3. **View alerts** when temperature violations occur
4. **Transfer ownership** between parties
5. **Scan QR code** from patient page
6. **View blockchain history** (if blockchain is configured)

---

## 📞 Need Help?

- Check the **DEPLOYMENT.md** for detailed deployment instructions
- Check the **README.md** for project overview
- Review the **QUICKSTART.md** for quick reference
- Check terminal logs for error messages

---

**Happy Coding! 🚀**




