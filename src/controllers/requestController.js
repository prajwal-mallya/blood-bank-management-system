const Request = require('../models/requestModel');
const asyncHandler = require('../utils/asyncHandler');
exports.getRequests = asyncHandler(async (req, res) => res.json({ requests: await Request.findAll(req.query.status) }));
exports.createRequest = asyncHandler(async (req, res) => {
  const { patientName, bloodGroup, units, hospitalName, urgency } = req.body;
  if (!patientName || !bloodGroup || !units || !hospitalName) return res.status(400).json({ message: 'Patient, blood group, units and hospital are required' });
  const id = await Request.create({ requestedBy: req.user.id, patientName, bloodGroup, units, hospitalName, urgency });
  res.status(201).json({ message: 'Blood request submitted', id, status: 'Pending' });
});
exports.approveRequest = asyncHandler(async (req, res) => { await Request.approve(req.params.id); res.json({ message: 'Request approved and stock deducted' }); });
exports.rejectRequest = asyncHandler(async (req, res) => {
  if (!(await Request.reject(req.params.id))) return res.status(400).json({ message: 'Request not found or already processed' });
  res.json({ message: 'Request rejected' });
});
