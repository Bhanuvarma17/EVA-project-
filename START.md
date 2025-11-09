# How to Start EVA Surprises Web App

## Quick Start Guide

### Step 1: Install Dependencies

First, install all dependencies for both backend and frontend:

```bash
# Install root dependencies (concurrently)
npm install

# Install backend and frontend dependencies
npm run install-all
```

**OR** install them separately:

```bash
# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Set Up MongoDB (Optional for now)

If you have MongoDB installed locally:
- Make sure MongoDB is running on your system
- The app will connect to `mongodb://localhost:27017/eva-surprises` by default

If you don't have MongoDB yet:
- You can still start the app (the backend will show a connection error, but the frontend will work)
- Or use MongoDB Atlas (cloud): Create a free account and get a connection string

To configure MongoDB connection:
1. Copy `backend/env.example` to `backend/.env`
2. Update the `MONGODB_URI` in `backend/.env` with your connection string

### Step 3: Start the Application

**Option 1: Start Both Servers Together (Recommended)**
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

**Option 2: Start Servers Separately**

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

### Step 4: Access the Application

Once started, open your browser and go to:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

The React app should automatically open in your browser!

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:
- Change the port in `backend/.env` (for backend)
- React will automatically use the next available port (for frontend)

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your connection string in `backend/.env`
- The app will still work, but database features won't function

### Dependencies Not Installing
- Make sure you have Node.js installed (v14 or higher)
- Try deleting `node_modules` folders and running `npm install` again

