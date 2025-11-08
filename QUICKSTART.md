# 🚀 PharmaTrace Quick Start Guide

## 🎯 Quick Start (3 Steps)

### Step 1: Install Dependencies

**Terminal 1 - Backend:**
```powershell
cd backend
npm install
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm install
```

**Terminal 3 - IoT Simulator:**
```powershell
cd iot-simulator
pip install -r requirements.txt
```

### Step 2: Configure Environment

**Backend:**
```powershell
cd backend
copy env.example .env
notepad .env  # Edit: Set MONGODB_URI=mongodb://localhost:27017/pharmatrace
```

**IoT Simulator:**
```powershell
cd iot-simulator
copy env.example .env
```

### Step 3: Start Services

**Terminal 1 - Start MongoDB (if local):**
```powershell
net start MongoDB
# OR use MongoDB Atlas (cloud) - no command needed
```

**Terminal 2 - Start Backend:**
```powershell
cd backend
npm run dev
```
✅ Backend: http://localhost:5000

**Terminal 3 - Start Frontend:**
```powershell
cd frontend
npm run dev
```
✅ Frontend: http://localhost:3000

**Terminal 4 - IoT Simulator (Optional):**
```powershell
cd iot-simulator
python simulator.py
```

---

## 📋 Detailed Instructions

**For complete step-by-step guide with all commands, see:** `STEP_BY_STEP_RUN.md`

---

## 🔐 Login Credentials

1. Open http://localhost:3000
2. Login with:
   - **Email:** `fda@pharmatrace.com`
   - **Password:** `any` (any password works)
   - **Role:** `FDA`

---

## ✅ Quick Test

1. **Create a Batch:** Click "Create Batch" → Fill form → Submit
2. **View Batches:** Click "Batches" tab
3. **View Alerts:** Click "Alerts" tab (if IoT simulator is running)
4. **Patient Scan:** Go to http://localhost:3000/scan

---

## 🆘 Troubleshooting

- **MongoDB Error:** Start MongoDB or use MongoDB Atlas
- **Port in Use:** Change PORT in `backend/.env` or kill process
- **Module Not Found:** Run `npm install` again

---

**For detailed troubleshooting, see:** `STEP_BY_STEP_RUN.md` or `HOW_TO_RUN.md`

