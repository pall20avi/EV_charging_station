#  Charging Station Manager POC

**Full-stack EV charging station management system with SQL Server backend**

## 🎬 Quick Demo Links
Frontend Dashboard: http://localhost:3000
Backend API: http://localhost:3001/api/stations
API Health Check: http://localhost:3001/health

## ✅ **All Requirements Delivered**
 **RESTful CRUD API** - Complete endpoints (GET/POST/PUT/DELETE)
 **SQL Database** - Table + 10 sample records (SSMS ready)
 **Dashboard** - Station cards showing Name + Status + Location link
 **Admin Forms** - Create/Update (toggle protected)
 **Status Styling** - Green="Operational", Red="Maintenance" 
 **1s Refresh** - Live counter + auto station refresh
 **Responsive UI** - Bootstrap 5 cards/grid

##  Tech Stack
Frontend: React 18 + TypeScript + Bootstrap 5 + Formik/Yup
Backend: Node.js 20 + TypeScript + Express + MSSQL
Database: SQL Server (Windows Authentication)


##  **Complete Setup Guide 

### **Prerequisites**
 SQL Server running
 Node.js 18+ installed
 SSMS (SQL Server Management Studio)
 Git (for GitHub submission)

text

### **Step 1: Database Setup**
```sql
-- 1. Open SSMS → Connect to DESKTOP-3FBH7
-- 2. Copy db-setup.sql → Paste & Execute
-- 3. Result: ChargingStations DB + stations table + 10 records ✅
Step 2: Backend API
bash
cd backend
npm install
npm run build
npm start

Expected Output:
✅ Connected to SQL Server
🚀 Backend API running on http://localhost:3001
📡 Test: http://localhost:3001/api/stations
🔍 Verify API:


Browser/Postman → http://localhost:3001/api/stations
Expected: JSON array with 10 stations ✅
Step 3: Frontend Dashboard
bash
cd frontend
npm install  
npm start

Expected Output:
 Local: http://localhost:3000
 Dashboard loads with 10 station cards
 User Flow Demo

1. localhost:3000 → Dashboard (10 stations + live counter)
2. Toggle "Admin" (top-right navbar)
3. "Add New" → Fill form → Submit  
4. Watch dashboard auto-refresh (1s)
5. Click Edit (pencil icon) → Update status
6. Status badge changes color instantly 

📁 Clean Folder Structure

charging-station-app/
├── backend/                    # TypeScript Node.js API
│   ├── src/
│   │   ├── db.ts             # SQL Server config
│   │   ├── stations.ts       # CRUD functions
│   │   └── server.ts         # Express server
│   ├── dist/                 # Compiled JavaScript
│   └── package.json
├── frontend/                  # React TypeScript UI
│   ├── src/
│   │   ├── components/       # HomePage.tsx, AddStation.tsx, EditStation.tsx
│   │   ├── utils/            # api.ts, validation.ts
│   │   └── types.ts
│   └── package.json
└── db-setup.sql              # Database setup script

 API Endpoints Tested

 GET  /api/stations           → List all stations
 POST /api/stations           → Create new station  
 PUT  /api/stations/:id       → Update station
 DELETE /api/stations/:id     → Delete station
