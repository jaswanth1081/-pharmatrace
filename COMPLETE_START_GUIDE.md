# 🚀 Complete Start Guide - PharmaTrace

## 📋 STEP-BY-STEP FROM THE BEGINNING

---

## ✅ STEP 1: Check Prerequisites

### Open PowerShell or Command Prompt

Run these commands to check if everything is installed:

```powershell
# Check Node.js (should show v18 or higher)
node --version

# Check npm
npm --version

# Check Python (should show v3.8 or higher)
python --version
```

**If any command shows "not found" or error:**

1. **Install Node.js:**
   - Download from: https://nodejs.org/
   - Install the LTS version
   - Restart your terminal after installation

2. **Install Python:**
   - Download from: https://www.python.org/downloads/
   - Make sure to check "Add Python to PATH" during installation
   - Restart your terminal after installation

---

## ✅ STEP 2: Navigate to Project Folder

### Open PowerShell or Command Prompt

```powershell
# Navigate to your project folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon"

# Verify you're in the right place (should show: backend, frontend, blockchain folders)
dir
```

**You should see folders like:**
- backend
- frontend
- blockchain
- iot-simulator
- ai-model

---

## ✅ STEP 3: Install Backend Dependencies

### In the same terminal

```powershell
# Go to backend folder
cd backend

# Install all packages (this will take 2-3 minutes)
npm install
```

**Wait for installation to complete.** You should see:
```
added 250+ packages
```

**If you see errors:**
- Make sure you have internet connection
- Try: `npm cache clean --force` then `npm install` again

---

## ✅ STEP 4: Configure Backend Environment

### Still in the backend folder

```powershell
# Create .env file with MongoDB Atlas connection
$content = @"
PORT=5000
MONGODB_URI=mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/pharmatrace?retryWrites=true&w=majority
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=
"@
$content | Out-File -FilePath .env -Encoding utf8

# Verify it was created
Get-Content .env
```

**You should see the .env file content printed.**

**Alternative method (if above doesn't work):**
```powershell
# Open notepad to create/edit .env file
notepad .env
```

**Then paste this in notepad:**
```
PORT=5000
MONGODB_URI=mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/pharmatrace?retryWrites=true&w=majority
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=
```

**Save and close notepad.**

---

## ✅ STEP 5: Install Frontend Dependencies

### Open a NEW Terminal Window (keep the first one open)

```powershell
# Navigate to project folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon"

# Go to frontend folder
cd frontend

# Install all packages (this will take 2-3 minutes)
npm install
```

**Wait for installation to complete.**

---

## ✅ STEP 6: Install IoT Simulator Dependencies

### Open a NEW Terminal Window (or use the same one after frontend installs)

```powershell
# Navigate to project folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon"

# Go to iot-simulator folder
cd iot-simulator

# Install Python packages
pip install -r requirements.txt
```

**If pip doesn't work, try:**
```powershell
python -m pip install -r requirements.txt
```

**You should see:**
```
Successfully installed requests-2.31.0 python-dotenv-1.0.0
```

---

## ✅ STEP 7: Configure IoT Simulator (Optional)

### In the iot-simulator folder

```powershell
# Create .env file for IoT simulator
$content = @"
API_BASE_URL=http://localhost:5000/api
BATCH_ID=BATCH001
"@
$content | Out-File -FilePath .env -Encoding utf8
```

**Or manually:**
```powershell
notepad .env
```

**Paste this:**
```
API_BASE_URL=http://localhost:5000/api
BATCH_ID=BATCH001
```

**Save and close.**

---

## ✅ STEP 8: Start Backend Server

### Go back to Terminal 1 (where you installed backend)

```powershell
# Make sure you're in backend folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\backend"

# Start the server
npm run dev
```

**✅ SUCCESS! You should see:**
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api
```

**⚠️ KEEP THIS TERMINAL RUNNING!** Don't close it.

**If you see "MongoDB connection error":**
- Check your internet connection (MongoDB Atlas is cloud-based)
- Make sure your IP is whitelisted in MongoDB Atlas (see Step 9)

---

## ✅ STEP 9: MongoDB Atlas Network Access (If Needed)

**Only do this if you see MongoDB connection errors:**

1. Go to: https://cloud.mongodb.com/
2. Login with your credentials
3. Click on your cluster (Cluster0)
4. Click **"Network Access"** (left sidebar)
5. Click **"Add IP Address"**
6. Click **"Allow Access from Anywhere"** (for development)
   - Or click "Add Current IP Address"
7. Click **"Confirm"**

**Wait 1-2 minutes for the change to take effect.**

---

## ✅ STEP 10: Start Frontend Server

### In Terminal 2 (where you installed frontend)

```powershell
# Make sure you're in frontend folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\frontend"

# Start the frontend
npm run dev
```

**✅ SUCCESS! You should see:**
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

**⚠️ KEEP THIS TERMINAL RUNNING!** Don't close it.

---

## ✅ STEP 11: Open the Application in Browser

1. **Open your web browser** (Chrome, Firefox, Edge, etc.)
2. **Go to:** http://localhost:3000
3. **You should see the Login Page! 🎉**

---

## ✅ STEP 12: Login to Dashboard

### On the Login Page:

1. **Email:** Type `fda@pharmatrace.com`
2. **Password:** Type `any` (or anything - any password works for demo)
3. **Role:** Select `FDA` from dropdown
4. **Click "Login"**

**✅ You should now see the Dashboard!**

---

## ✅ STEP 13: Test the Application

### Create a Batch:

1. Click on **"Create Batch"** tab (at the top)
2. Fill in the form:
   - **Batch ID:** `BATCH001`
   - **Product Name:** `Vaccine XYZ`
   - **Quantity:** `1000`
   - **Expiry Date:** Select any date
3. Click **"Create Batch"**
4. **✅ You should see a QR code appear!**

### View Batches:

1. Click on **"Batches"** tab
2. You should see `BATCH001` in the list

---

## ✅ STEP 14: (Optional) Run IoT Simulator

### Open a NEW Terminal Window (Terminal 3)

```powershell
# Navigate to iot-simulator folder
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\iot-simulator"

# Run the simulator
python simulator.py
```

**✅ You should see:**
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

**⚠️ KEEP THIS TERMINAL RUNNING!** It will send data every 5 seconds.

**Now go back to your browser:**
1. Click on **"Alerts"** tab in the dashboard
2. You should see sensor data being logged
3. If temperature goes above 8°C or below 2°C, you'll see alerts appear!

---

## ✅ STEP 15: Test Patient Scan Page

### In Your Browser:

1. Go to: **http://localhost:3000/scan**
2. Enter Batch ID: `BATCH001`
3. Click **"Verify"**
4. **✅ You should see:**
   - Batch information
   - Blockchain history
   - Sensor data history
   - Alerts (if any)

---

## 📊 Summary of Running Services

You should have **4 terminals running**:

1. **Terminal 1:** Backend Server (`npm run dev` in backend folder)
   - Should show: `Server running on http://localhost:5000`

2. **Terminal 2:** Frontend Server (`npm run dev` in frontend folder)
   - Should show: `Local: http://localhost:3000`

3. **Terminal 3:** IoT Simulator (`python simulator.py` in iot-simulator folder)
   - Should show: Sensor data being sent every 5 seconds

4. **Browser:** http://localhost:3000
   - Dashboard should be open and working

---

## 🎯 Quick Command Reference

### All Commands in Order:

```powershell
# TERMINAL 1: Backend
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\backend"
npm install
# Create .env file (see Step 4)
npm run dev

# TERMINAL 2: Frontend
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\frontend"
npm install
npm run dev

# TERMINAL 3: IoT Simulator (Optional)
cd "C:\Users\SUMANTH CHOWDARY\OneDrive\Desktop\hackthon\iot-simulator"
pip install -r requirements.txt
# Create .env file (see Step 7)
python simulator.py
```

---

## 🔧 Troubleshooting

### Problem: "Cannot find module"
**Solution:**
```powershell
# Delete and reinstall
cd backend  # or frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Problem: "Port 5000 already in use"
**Solution:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F

# OR change port in backend/.env
PORT=5001
```

### Problem: "MongoDB connection error"
**Solution:**
1. Check internet connection
2. Whitelist your IP in MongoDB Atlas (Step 9)
3. Verify connection string in `backend/.env`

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
1. Check if backend is running: http://localhost:5000/api/health
2. Check browser console (Press F12 → Console tab)
3. Make sure both frontend and backend terminals are running

---

## ✅ Verification Checklist

Run through this checklist:

- [ ] Node.js is installed (`node --version`)
- [ ] Python is installed (`python --version`)
- [ ] Backend dependencies installed (`npm install` in backend)
- [ ] Frontend dependencies installed (`npm install` in frontend`)
- [ ] Backend .env file created with MongoDB connection
- [ ] Backend server running (Terminal shows "Server running")
- [ ] Frontend server running (Terminal shows "Local: http://localhost:3000")
- [ ] Can access http://localhost:3000 in browser
- [ ] Can login to dashboard
- [ ] Can create a batch
- [ ] QR code appears after creating batch
- [ ] IoT simulator is sending data (optional)
- [ ] Alerts page shows data (optional)

---

## 🎉 Success!

If everything is working:

- ✅ **Backend:** http://localhost:5000
- ✅ **Frontend:** http://localhost:3000
- ✅ **Patient Scan:** http://localhost:3000/scan
- ✅ **API Health:** http://localhost:5000/api/health

**You're all set! 🚀**

---

## 📝 Important Notes

1. **Keep all terminals running** while using the application
2. **Press Ctrl+C** in any terminal to stop that service
3. **MongoDB Atlas is cloud-based** - no local MongoDB needed
4. **Blockchain is optional** - system works without it
5. **Create a batch first** before running IoT simulator

---

## 🆘 Still Having Issues?

1. Check terminal output for error messages
2. Verify all prerequisites are installed
3. Make sure MongoDB Atlas IP is whitelisted
4. Check that ports 3000 and 5000 are not in use
5. Try restarting all services

**Happy Coding! 🎓**


