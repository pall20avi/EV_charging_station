"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPool = exports.connectDB = void 0;
const mssql_1 = __importDefault(require("mssql"));
const dbConfig = {
    server: 'localhost',
    user: 'sa',
    password: 'Pallavi@7599', // 🔥 Put your real password here
    database: 'ChargingStations',
    options: {
        encrypt: false,
        trustServerCertificate: true
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};
let dbPool = null;
// Connect to DB (call once in server.ts)
const connectDB = async () => {
    try {
        if (!dbPool) {
            console.log('🔄 Connecting to database...');
            dbPool = await mssql_1.default.connect(dbConfig);
            console.log('✅ Connected to SQL Server');
        }
        return dbPool;
    }
    catch (error) {
        console.error('❌ Database connection failed:', error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
// Always get initialized pool
const getPool = async () => {
    if (!dbPool) {
        dbPool = await (0, exports.connectDB)();
    }
    return dbPool;
};
exports.getPool = getPool;
