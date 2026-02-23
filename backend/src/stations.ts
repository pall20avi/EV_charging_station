import sql from 'mssql';
import { getPool } from './db';

export interface Station {
  id: number;
  stationName: string;
  address: string;
  pincode: string;
  connector: string;
  status: string;
  locationUrl: string;
}

export const getAllStations = async (): Promise<Station[]> => {
  try {
    const pool = await getPool();

    const result = await pool
      .request()
      .query<Station>('SELECT * FROM stations ORDER BY createdDate DESC');

    return result.recordset;
  } catch (error) {
    console.error('Error getting stations:', error);
    throw error;
  }
};

export const addStation = async (
  stationData: Omit<Station, 'id'>
): Promise<Station> => {
  try {
    const pool = await getPool();

    const result = await pool
      .request()
      .input('stationName', sql.NVarChar, stationData.stationName)
      .input('address', sql.NVarChar, stationData.address)
      .input('pincode', sql.NVarChar, stationData.pincode)
      .input('connector', sql.NVarChar, stationData.connector)
      .input('status', sql.NVarChar, stationData.status)
      .input('locationUrl', sql.NVarChar, stationData.locationUrl)
      .query(`
        INSERT INTO stations 
        (stationName, address, pincode, connector, status, locationUrl)
        OUTPUT INSERTED.*
        VALUES (@stationName, @address, @pincode, @connector, @status, @locationUrl)
      `);

    return result.recordset[0];
  } catch (error) {
    console.error('Error adding station:', error);
    throw error;
  }
};

export const updateStation = async (
  id: number,
  updates: Partial<Station>
): Promise<Station> => {
  try {
    const pool = await getPool();

    if (Object.keys(updates).length === 0) {
      throw new Error('No fields provided for update');
    }

    const request = pool.request().input('id', sql.Int, id);

    const fields = Object.keys(updates)
      .map((key) => {
        request.input(key, (updates as any)[key]);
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
  } catch (error) {
    console.error('Error updating station:', error);
    throw error;
  }
};

export const deleteStation = async (id: number): Promise<boolean> => {
  try {
    const pool = await getPool();

    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query('DELETE FROM stations WHERE id = @id');

    return result.rowsAffected[0] > 0;
  } catch (error) {
    console.error('Error deleting station:', error);
    throw error;
  }
};
