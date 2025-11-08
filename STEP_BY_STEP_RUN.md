# 📋 Step-by-Step: How to Run PharmaTrace

## 🎯 Overview

You'll need **4 terminal windows** open:
1. Terminal 1: MongoDB (optional if using cloud)
2. Terminal 2: Backend Server
3. Terminal 3: Frontend Server
4. Terminal 4: IoT Simulator (optional)

---

## ✅ STEP 1: Check Prerequisites

### Open Terminal 1 (Command Prompt or PowerShell)

Run these commands to check if everything is installed:

```powershell
# Check Node.js (should show version 18 or higher)
node --version

# Check npm
npm --version

# Check Python (should show version 3.8 or higher)
python --version

# Check if MongoDB is installed (optional)
mongod --version
```

**If any command fails:**
- Install Node.js from: https://nodejs.org/
- Install Python from: https://www.python.org/
- Install MongoDB from: https://www.mongodb.com/try/download/community
  OR use MongoDB Atlas (cloud - free): https://www.mongodb.com/cloud/atlas

---

## ✅ STEP 2: Navigate to Project Directory

### In Terminal 1

```powershell
# Navigate to your project folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon"

# Verify you're in the right place (should show: backend, frontend, blockchain, etc.)
dir
```

---

## ✅ STEP 3: Install Backend Dependencies

### In Terminal 1

```powershell
# Navigate to backend folder
cd backend

# Install all backend packages (this may take 2-3 minutes)
npm install

# Wait for installation to complete - you should see "added X packages"
```

**Expected output:**
```
added 250 packages, and audited 251 packages in 30s
```

---

## ✅ STEP 4: Configure Backend Environment

### In Terminal 1 (still in backend folder)

```powershell
# Copy the example environment file
copy env.example .env

# Now edit the .env file
notepad .env
```

**In the .env file, make sure these are set:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmatrace
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=
```

**Save and close** the .env file.

**If using MongoDB Atlas (cloud) instead of local:**
- Get connection string from MongoDB Atlas
- Replace `MONGODB_URI` with: `mongodb+srv://username:password@cluster.mongodb.net/pharmatrace`

---

## ✅ STEP 5: Install Frontend Dependencies

### Open Terminal 2 (New Terminal Window)

```powershell
# Navigate to project folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon"

# Navigate to frontend folder
cd frontend

# Install all frontend packages (this may take 2-3 minutes)
npm install

# Wait for installation to complete
```

---

## ✅ STEP 6: Install IoT Simulator Dependencies

### Open Terminal 3 (New Terminal Window)

```powershell
# Navigate to project folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon"

# Navigate to iot-simulator folder
cd iot-simulator

# Install Python packages
pip install -r requirements.txt

# Or if pip doesn't work, try:
python -m pip install -r requirements.txt
```

**Expected output:**
```
Successfully installed requests-2.31.0 python-dotenv-1.0.0
```

---

## ✅ STEP 7: Start MongoDB

### Option A: Using Local MongoDB

**If you have MongoDB installed locally:**

```powershell
# In Terminal 1 (or new terminal)
# Start MongoDB service (Windows)
net start MongoDB

# OR if MongoDB is in PATH, just run:
mongod
```

**Leave this terminal running!**

### Option B: Using MongoDB Atlas (Cloud - Recommended)

**No need to run anything!** Just make sure your connection string in `backend/.env` is correct.

**To set up MongoDB Atlas:**
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create free account
3. Create a free cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update `MONGODB_URI` in `backend/.env`

---

## ✅ STEP 8: Start Backend Server

### In Terminal 1 (or Terminal 2 if MongoDB is running elsewhere)

```powershell
# Make sure you're in backend folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\backend"

# Start the backend server
npm run dev
```

**Expected output:**
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api
```

**✅ Keep this terminal running!** Don't close it.

**If you see errors:**
- "MongoDB connection error" → Check if MongoDB is running (Step 7)
- "Port 5000 already in use" → Change PORT in `.env` to 5001

---

## ✅ STEP 9: Start Frontend Server

### In Terminal 2 (or Terminal 3 if others are in use)

```powershell
# Make sure you're in frontend folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\frontend"

# Start the frontend server
npm run dev
```

**Expected output:**
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**✅ Keep this terminal running!** Don't close it.

---

## ✅ STEP 10: Open the Application

### Open Your Web Browser

1. **Go to:** http://localhost:3000
2. You should see the **Login Page**

### Login with Demo Credentials:

- **Email:** `fda@pharmatrace.com`
- **Password:** `any` (literally type "any" or anything)
- **Role:** `FDA` (or select from dropdown)
- Click **Login**

**You should now see the Dashboard! 🎉**

---

## ✅ STEP 11: Test the Application

### Create a Batch:

1. Click on **"Create Batch"** tab
2. Fill in:
   - **Batch ID:** `BATCH001`
   - **Product Name:** `Vaccine XYZ`
   - **Quantity:** `1000`
   - **Expiry Date:** (select any date)
3. Click **"Create Batch"**
4. You should see a **QR code** appear! ✅

### View Batches:

1. Click on **"Batches"** tab
2. You should see `BATCH001` in the list

---

## ✅ STEP 12: (Optional) Run IoT Simulator

### In Terminal 3 (or Terminal 4)

```powershell
# Make sure you're in iot-simulator folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\iot-simulator"

# Configure IoT simulator (if not already done)
copy env.example .env
# Edit .env file and make sure BATCH_ID matches the one you created
notepad .env

# Run the simulator
python simulator.py
```

**Expected output:**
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
✅ [16:30:20] Data sent: Temp=6.2°C, GPS=(40.7130, -74.0058)
```

**✅ Keep this terminal running!** It will send data every 5 seconds.

**Now go back to your browser:**
1. Click on **"Alerts"** tab in the dashboard
2. You should see sensor data being logged
3. If temperature goes above 8°C or below 2°C, you'll see alerts!

---

## ✅ STEP 13: Test Patient Scan Page

### In Your Browser:

1. Go to: http://localhost:3000/scan
2. Enter Batch ID: `BATCH001`
3. Click **"Verify"**
4. You should see:
   - Batch information
   - Blockchain history
   - Sensor data history
   - Alerts (if any)

---

## 🎯 Quick Command Reference

### All Commands in One Place:

```powershell
# TERMINAL 1: Backend
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\backend"
npm install
copy env.example .env
notepad .env  # Edit and save
npm run dev

# TERMINAL 2: Frontend
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\frontend"
npm install
npm run dev

# TERMINAL 3: IoT Simulator
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\iot-simulator"
pip install -r requirements.txt
copy env.example .env
python simulator.py

# TERMINAL 4: MongoDB (if using local)
mongod
# OR
net start MongoDB
```

---

## 🔧 Troubleshooting

### Problem: "Cannot find module"

**Solution:**
```powershell
# Delete node_modules and reinstall
cd backend  # or frontend
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Problem: "Port 5000 already in use"

**Solution:**
```powershell
# Find what's using the port
netstat -ano | findstr :5000

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F

# OR change port in backend/.env
PORT=5001
```

### Problem: "MongoDB connection error"

**Solution:**
```powershell
# Check if MongoDB is running
mongosh

# If it says "command not found", start MongoDB:
net start MongoDB

# OR use MongoDB Atlas (cloud) - update .env with connection string
```

### Problem: "Python not found"

**Solution:**
```powershell
# Try python3 instead
python3 simulator.py

# OR use full path
py simulator.py
```

### Problem: Frontend shows blank page

**Solution:**
1. Check if backend is running (http://localhost:5000/api/health)
2. Check browser console for errors (F12)
3. Make sure both frontend and backend are running

---

## ✅ Verification Checklist

Run through this checklist to make sure everything is working:

- [ ] Backend is running (Terminal shows "Server running on http://localhost:5000")
- [ ] Frontend is running (Terminal shows "Local: http://localhost:3000")
- [ ] Can access http://localhost:3000 in browser
- [ ] Can login to dashboard
- [ ] Can create a batch
- [ ] QR code appears after creating batch
- [ ] IoT simulator is sending data (optional)
- [ ] Alerts page shows data (optional)
- [ ] Patient scan page works (optional)

---

## 🎉 Success!

If everything is working:
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:3000
- ✅ Patient Scan: http://localhost:3000/scan
- ✅ API Health: http://localhost:5000/api/health

**You're all set! 🚀**

---

## 📝 Important Notes

1. **Keep all terminals running** while using the application
2. **Press Ctrl+C** in any terminal to stop that service
3. **MongoDB must be running** (local or cloud) for backend to work
4. **Blockchain is optional** - system works without it
5. **Create a batch first** before running IoT simulator

---

## 🆘 Still Having Issues?

1. Check the terminal output for error messages
2. Verify all prerequisites are installed
3. Make sure MongoDB is running
4. Check that ports 3000 and 5000 are not in use
5. Try restarting all services

**Happy Coding! 🎓**




