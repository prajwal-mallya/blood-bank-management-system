const jwt = require('jsonwebtoken');
// Verifies the JWT sent as: Authorization: Bearer <token>
exports.protect = (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authorised, no token' });
  try { req.user = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET); next(); }
  catch { return res.status(401).json({ message: 'Token invalid or expired' }); }
};
// Role-based access, e.g. authorize('admin', 'hospital')
exports.authorize = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: `Role '${req.user.role}' cannot access this route` });
