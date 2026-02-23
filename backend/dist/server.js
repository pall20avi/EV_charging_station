"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const db_1 = require("./db");
const stations_1 = require("./stations");
const app = (0, express_1.default)();
const PORT = 3001;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
//
// ROUTES
//
// GET all stations
app.get('/api/stations', async (req, res) => {
    try {
        const stations = await (0, stations_1.getAllStations)();
        res.json(stations);
    }
    catch (error) {
        console.error('❌ GET /api/stations error:', error);
        res.status(500).json({ error: 'Failed to get stations' });
    }
});
// CREATE station
app.post('/api/stations', async (req, res) => {
    try {
        const newStation = await (0, stations_1.addStation)(req.body);
        res.status(201).json(newStation);
    }
    catch (error) {
        console.error('❌ POST /api/stations error:', error);
        res.status(500).json({ error: 'Failed to create station' });
    }
});
// UPDATE station
app.put('/api/stations/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid station ID' });
        }
        const updatedStation = await (0, stations_1.updateStation)(id, req.body);
        res.json(updatedStation);
    }
    catch (error) {
        console.error('❌ PUT /api/stations/:id error:', error);
        if (error.message === 'Station not found') {
            res.status(404).json({ error: 'Station not found' });
        }
        else {
            res.status(500).json({ error: 'Failed to update station' });
        }
    }
});
// DELETE station
app.delete('/api/stations/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid station ID' });
        }
        const deleted = await (0, stations_1.deleteStation)(id);
        if (deleted) {
            res.json({ success: true });
        }
        else {
            res.status(404).json({ error: 'Station not found' });
        }
    }
    catch (error) {
        console.error('❌ DELETE /api/stations/:id error:', error);
        res.status(500).json({ error: 'Failed to delete station' });
    }
});
//
// START SERVER AFTER DB CONNECTION
//
const startServer = async () => {
    try {
        console.log('🔄 Connecting to database...');
        await (0, db_1.connectDB)(); // 🔥 WAIT HERE
        console.log('✅ Database connected successfully');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📡 API endpoint: http://localhost:${PORT}/api/stations`);
        });
    }
    catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};
startServer();
//
// GLOBAL ERROR HANDLERS (Optional but Recommended)
//
process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Promise Rejection:', err);
});
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
});
