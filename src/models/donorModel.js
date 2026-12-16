const db = require('../config/db');
exports.findAll = async ({ bloodGroup, search } = {}) => {
  let sql = 'SELECT * FROM donors WHERE 1=1'; const params = [];
  if (bloodGroup) { sql += ' AND blood_group = ?'; params.push(bloodGroup); }
  if (search) { sql += ' AND (name LIKE ? OR city LIKE ? OR phone LIKE ?)'; params.push(`%${search}%`, `%${search}%`, `%${search}%`); }
  sql += ' ORDER BY created_at DESC';
  return (await db.query(sql, params))[0];
};
exports.create = async (d) => {
  const [r] = await db.query(
    'INSERT INTO donors (user_id,name,blood_group,age,gender,phone,city,last_donation_date) VALUES (?,?,?,?,?,?,?,?)',
    [d.userId || null, d.name, d.bloodGroup, d.age, d.gender, d.phone, d.city, d.lastDonationDate || null]);
  return r.insertId;
};
exports.remove = async (id) => (await db.query('DELETE FROM donors WHERE id = ?', [id]))[0].affectedRows;
