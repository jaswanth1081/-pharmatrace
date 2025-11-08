# 🔧 MongoDB Atlas Setup Instructions

## Your MongoDB Connection String

You've provided:
```
mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/?appName=Cluster0
```

## Step 1: Update backend/.env file

**Open the file:** `backend/.env`

**Update the MONGODB_URI line to:**
```env
MONGODB_URI=mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/pharmatrace?retryWrites=true&w=majority
```

**Important changes:**
- Added database name: `/pharmatrace` (after .net/)
- Added connection options: `?retryWrites=true&w=majority`
- Removed: `?appName=Cluster0` (not needed for connection)

## Step 2: Complete .env file should look like:

```env
PORT=5000
MONGODB_URI=mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/pharmatrace?retryWrites=true&w=majority
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=
```

## Step 3: Create/Update .env file manually

### Option A: Using Notepad

```powershell
cd backend
notepad .env
```

Then paste this content:
```
PORT=5000
MONGODB_URI=mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/pharmatrace?retryWrites=true&w=majority
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=
```

Save and close.

### Option B: Using PowerShell

```powershell
cd backend
@"
PORT=5000
MONGODB_URI=mongodb+srv://admin:Jaswanth@cluster0.tzvpvv0.mongodb.net/pharmatrace?retryWrites=true&w=majority
BLOCKCHAIN_RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=
PRIVATE_KEY=
"@ | Out-File -FilePath .env -Encoding utf8
```

## Step 4: Test the connection

```powershell
cd backend
npm run dev
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

If you see "MongoDB connection error", check:
1. Internet connection (MongoDB Atlas is cloud-based)
2. Your IP is whitelisted in MongoDB Atlas (Network Access)
3. Connection string is correct

## MongoDB Atlas Network Access

If connection fails, you may need to whitelist your IP:

1. Go to: https://cloud.mongodb.com/
2. Click on your cluster
3. Go to "Network Access"
4. Click "Add IP Address"
5. Click "Allow Access from Anywhere" (for development) or add your specific IP
6. Save

## Security Note

⚠️ **Important:** Never commit the `.env` file to Git! It contains your password.

The `.env` file should already be in `.gitignore`, but double-check:
- `backend/.env` should NOT be tracked by Git
- Only `backend/env.example` should be committed

---

**Once configured, you're ready to run the backend!** 🚀




