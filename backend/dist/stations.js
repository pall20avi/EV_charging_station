"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteStation = exports.updateStation = exports.addStation = exports.getAllStations = void 0;
const mssql_1 = __importDefault(require("mssql"));
const db_1 = require("./db");
//
// GET ALL STATIONS
//
const getAllStations = async () => {
    try {
        const pool = await (0, db_1.getPool)();
        const result = await pool
            .request()
            .query('SELECT * FROM stations ORDER BY createdDate DESC');
        return result.recordset;
    }
    catch (error) {
        console.error('Error getting stations:', error);
        throw error;
    }
};
exports.getAllStations = getAllStations;
//
// ADD STATION
//
const addStation = async (stationData) => {
    try {
        const pool = await (0, db_1.getPool)();
        const result = await pool
            .request()
            .input('stationName', mssql_1.default.NVarChar, stationData.stationName)
            .input('address', mssql_1.default.NVarChar, stationData.address)
            .input('pincode', mssql_1.default.NVarChar, stationData.pincode)
            .input('connector', mssql_1.default.NVarChar, stationData.connector)
            .input('status', mssql_1.default.NVarChar, stationData.status)
            .input('locationUrl', mssql_1.default.NVarChar, stationData.locationUrl)
            .query(`
        INSERT INTO stations 
        (stationName, address, pincode, connector, status, locationUrl)
        OUTPUT INSERTED.*
        VALUES (@stationName, @address, @pincode, @connector, @status, @locationUrl)
      `);
        return result.recordset[0];
    }
    catch (error) {
        console.error('Error adding station:', error);
        throw error;
    }
};
exports.addStation = addStation;
//
// UPDATE STATION
//
const updateStation = async (id, updates) => {
    try {
        const pool = await (0, db_1.getPool)();
        if (Object.keys(updates).length === 0) {
            throw new Error('No fields provided for update');
        }
        const request = pool.request().input('id', mssql_1.default.Int, id);
        const fields = Object.keys(updates)
            .map((key) => {
            request.input(key, updates[key]);
            return `${key} = @${key}`;
        })
            .join(', ');
        const result = await request.query(`
      UPDATE stations
      SET ${fields}
      OUTPUT INSERTED.*
      WHERE id = @id
    `);
        if (result.recordset.length === 0) {
            throw new Error('Station not found');
        }
        return result.recordset[0];
    }
    catch (error) {
        console.error('Error updating station:', error);
        throw error;
    }
};
exports.updateStation = updateStation;
//
// DELETE STATION
//
const deleteStation = async (id) => {
    try {
        const pool = await (0, db_1.getPool)();
        const result = await pool
            .request()
            .input('id', mssql_1.default.Int, id)
            .query('DELETE FROM stations WHERE id = @id');
        return result.rowsAffected[0] > 0;
    }
    catch (error) {
        console.error('Error deleting station:', error);
        throw error;
    }
};
exports.deleteStation = deleteStation;
