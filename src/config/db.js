const mysql = require('mysql2/promise');
require('dotenv').config();
// Connection pool: reuses connections instead of opening a new one per query.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'blood_bank',
  waitForConnections: true, connectionLimit: 10, queueLimit: 0,
  // Local Docker MySQL uses caching_sha2_password; allow key retrieval on localhost.
  allowPublicKeyRetrieval: true,
});
module.exports = pool;
