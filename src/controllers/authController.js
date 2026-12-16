const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Donor = require('../models/donorModel');
const asyncHandler = require('../utils/asyncHandler');
const sign = (u) => jwt.sign({ id: u.id, name: u.name, email: u.email, role: u.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

// POST /api/auth/register  { name, email, password, role, bloodGroup, age, gender, phone, city }
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'donor' } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
  if (!['admin', 'donor', 'hospital'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
  if (await User.findByEmail(email)) return res.status(409).json({ message: 'Email already registered' });
  const passwordHash = await bcrypt.hash(password, 10);
  const id = await User.create({ name, email, passwordHash, role });
  if (role === 'donor' && req.body.bloodGroup) {
    await Donor.create({ userId: id, name, bloodGroup: req.body.bloodGroup, age: req.body.age, gender: req.body.gender, phone: req.body.phone, city: req.body.city });
  }
  res.status(201).json({ token: sign({ id, name, email, role }), user: { id, name, email, role } });
});
// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const user = await User.findByEmail(req.body.email || '');
  if (!user || !(await bcrypt.compare(req.body.password || '', user.password_hash)))
    return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: sign(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
// GET /api/auth/me
exports.me = (req, res) => res.json({ user: req.user });
