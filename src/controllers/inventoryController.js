const Inventory = require('../models/inventoryModel');
const asyncHandler = require('../utils/asyncHandler');
exports.getInventory = asyncHandler(async (req, res) => res.json({ inventory: await Inventory.findAll() }));
// PATCH /api/inventory/:bloodGroup  { delta: 1 }  (admin only)
exports.adjustInventory = asyncHandler(async (req, res) => {
  const delta = Number(req.body.delta);
  if (!Number.isInteger(delta) || delta === 0) return res.status(400).json({ message: 'delta must be a non-zero integer' });
  if (!(await Inventory.adjust(req.params.bloodGroup, delta)))
    return res.status(400).json({ message: 'Cannot adjust: stock would go below zero or group not found' });
  res.json({ message: 'Inventory updated', inventory: await Inventory.findAll() });
});
