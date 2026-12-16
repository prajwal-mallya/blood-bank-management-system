const db = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');
// GET /api/dashboard — one call for all dashboard cards.
exports.getDashboard = asyncHandler(async (req, res) => {
  const [[units]] = await db.query('SELECT COALESCE(SUM(units),0) AS totalUnits FROM blood_inventory');
  const [[donors]] = await db.query('SELECT COUNT(*) AS totalDonors FROM donors');
  const [[pending]] = await db.query("SELECT COUNT(*) AS pendingRequests FROM blood_requests WHERE status = 'Pending'");
  const [[appts]] = await db.query("SELECT COUNT(*) AS upcomingAppointments FROM appointments WHERE status = 'Scheduled'");
  const [inventory] = await db.query('SELECT * FROM blood_inventory');
  res.json({ ...units, ...donors, ...pending, ...appts, inventory,
    lowStock: inventory.filter((i) => i.units <= 5) });
});
