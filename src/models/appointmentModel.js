const db = require('../config/db');
exports.findAll = async () => (await db.query(
  `SELECT a.*, d.name AS donor_name, d.blood_group FROM appointments a JOIN donors d ON d.id = a.donor_id ORDER BY a.appointment_date DESC`))[0];
exports.create = async (a) => (await db.query(
  'INSERT INTO appointments (donor_id,appointment_date,appointment_time,centre) VALUES (?,?,?,?)',
  [a.donorId, a.date, a.time, a.centre]))[0].insertId;
exports.updateStatus = async (id, status) => (await db.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id]))[0].affectedRows;
