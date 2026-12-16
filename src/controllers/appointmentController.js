const Appointment = require('../models/appointmentModel');
const Inventory = require('../models/inventoryModel');
const Donor = require('../models/donorModel');
const asyncHandler = require('../utils/asyncHandler');
exports.getAppointments = asyncHandler(async (req, res) => res.json({ appointments: await Appointment.findAll() }));
exports.createAppointment = asyncHandler(async (req, res) => {
  const { donorId, date, time, centre } = req.body;
  if (!donorId || !date || !time) return res.status(400).json({ message: 'Donor, date and time are required' });
  res.status(201).json({ message: 'Appointment booked', id: await Appointment.create({ donorId, date, time, centre }) });
});
// Completing an appointment adds 1 unit of the donor's blood group to inventory.
exports.completeAppointment = asyncHandler(async (req, res) => {
  const all = await Appointment.findAll();
  const appt = all.find((a) => a.id === Number(req.params.id));
  if (!appt || appt.status !== 'Scheduled') return res.status(400).json({ message: 'Appointment not found or already processed' });
  await Appointment.updateStatus(appt.id, 'Completed');
  await Inventory.adjust(appt.blood_group, 1);
  res.json({ message: `Donation completed, ${appt.blood_group} stock increased by 1` });
});
exports.cancelAppointment = asyncHandler(async (req, res) => {
  await Appointment.updateStatus(req.params.id, 'Cancelled');
  res.json({ message: 'Appointment cancelled' });
});
