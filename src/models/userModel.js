const db = require('../config/db');
exports.findByEmail = async (email) => (await db.query('SELECT * FROM users WHERE email = ?', [email]))[0][0];
exports.create = async ({ name, email, passwordHash, role }) => {
  const [r] = await db.query('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)', [name, email, passwordHash, role]);
  return r.insertId;
};
