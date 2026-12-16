require('dotenv').config();
const app = require('./app');
const db = require('./config/db');
const PORT = process.env.PORT || 5000;
(async () => {
  try { await db.query('SELECT 1'); console.log('✅ MySQL connected'); }
  catch (e) { console.warn('⚠️  MySQL not connected yet — check .env and run database/schema.sql. UI demo still loads.'); }
  app.listen(PORT, () => console.log(`🩸 BloodLink running at http://localhost:${PORT}`));
})();
