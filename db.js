const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'senac_user',
  password: 'senac123456',
  database: 'senacBD',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;