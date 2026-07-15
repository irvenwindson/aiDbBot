const sql = require('mssql');

const sqlConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT || 1433),
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

async function executeReadQuery(query) {
  if (!process.env.DB_SERVER || !process.env.DB_DATABASE || !process.env.DB_USER || !process.env.DB_PASSWORD) {
    throw new Error('MSSQL connection settings are incomplete. Set the database environment variables in .env.');
  }

  const pool = await sql.connect(sqlConfig);
  const result = await pool.request().query(query);
  await pool.close();

  return result.recordset || [];
}

module.exports = { executeReadQuery };
