const db = require('../config/db');
exports.findAll = async () => (await db.query('SELECT * FROM blood_inventory ORDER BY FIELD(blood_group,"A+","A-","B+","B-","AB+","AB-","O+","O-")'))[0];
exports.adjust = async (bloodGroup, delta) => {
  const [r] = await db.query('UPDATE blood_inventory SET units = units + ? WHERE blood_group = ? AND units + ? >= 0', [delta, bloodGroup, delta]);
  return r.affectedRows;
};
