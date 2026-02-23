import sql from 'mssql';

const dbConfig: sql.config = {
  server: 'localhost',
  user: 'sa',
  password: 'Pallavi@7599',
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

let dbPool: sql.ConnectionPool | null = null;

// DB connection
export const connectDB = async (): Promise<sql.ConnectionPool> => {
  try {
    if (!dbPool) {
      console.log('🔄 Connecting to database...');
      dbPool = await sql.connect(dbConfig);
      console.log('✅ Connected to SQL Server');
    }
    return dbPool;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
};


export const getPool = async (): Promise<sql.ConnectionPool> => {
  if (!dbPool) {
    dbPool = await connectDB();
  }
  return dbPool!;
};
