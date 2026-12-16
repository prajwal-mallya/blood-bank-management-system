const db = require('../config/db');
exports.findAll = async (status) => status
  ? (await db.query('SELECT * FROM blood_requests WHERE status = ? ORDER BY created_at DESC', [status]))[0]
  : (await db.query('SELECT * FROM blood_requests ORDER BY created_at DESC'))[0];
exports.create = async (r) => {
  const [res] = await db.query(
    'INSERT INTO blood_requests (requested_by,patient_name,blood_group,units,hospital_name,urgency) VALUES (?,?,?,?,?,?)',
    [r.requestedBy || null, r.patientName, r.bloodGroup, r.units, r.hospitalName, r.urgency || 'Normal']);
  return res.insertId;
};
// Approve inside a transaction so stock deduction + status update succeed or fail together.
exports.approve = async (id) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [[req]] = await conn.query('SELECT * FROM blood_requests WHERE id = ? FOR UPDATE', [id]);
    if (!req) throw Object.assign(new Error('Request not found'), { statusCode: 404 });
    if (req.status !== 'Pending') throw Object.assign(new Error('Request already processed'), { statusCode: 400 });
    const [upd] = await conn.query('UPDATE blood_inventory SET units = units - ? WHERE blood_group = ? AND units >= ?', [req.units, req.blood_group, req.units]);
    if (!upd.affectedRows) throw Object.assign(new Error(`Not enough ${req.blood_group} stock`), { statusCode: 400 });
    await conn.query("UPDATE blood_requests SET status = 'Approved' WHERE id = ?", [id]);
    await conn.commit(); return req;
  } catch (e) { await conn.rollback(); throw e; } finally { conn.release(); }
};
exports.reject = async (id) => (await db.query("UPDATE blood_requests SET status = 'Rejected' WHERE id = ? AND status = 'Pending'", [id]))[0].affectedRows;
