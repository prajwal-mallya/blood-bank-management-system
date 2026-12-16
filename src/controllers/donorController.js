const Donor = require('../models/donorModel');
const asyncHandler = require('../utils/asyncHandler');
const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
exports.getDonors = asyncHandler(async (req, res) => res.json({ donors: await Donor.findAll(req.query) }));
exports.createDonor = asyncHandler(async (req, res) => {
  const { name, bloodGroup, age, gender, phone, city, lastDonationDate } = req.body;
  if (!name || !GROUPS.includes(bloodGroup) || !phone) return res.status(400).json({ message: 'Name, valid blood group and phone are required' });
  if (age < 18 || age > 65) return res.status(400).json({ message: 'Donor age must be between 18 and 65' });
  const id = await Donor.create({ name, bloodGroup, age, gender, phone, city, lastDonationDate });
  res.status(201).json({ message: 'Donor registered', id });
});
exports.deleteDonor = asyncHandler(async (req, res) => {
  if (!(await Donor.remove(req.params.id))) return res.status(404).json({ message: 'Donor not found' });
  res.json({ message: 'Donor deleted' });
});
