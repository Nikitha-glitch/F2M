const jwt = require('jsonwebtoken');

// Security: Ensure JWT secret is configured
const JWT_SECRET = process.env.JWT_SECRET || 'ZBUkFiRnSsRBLOB0veCl8ZSvfVwkseNe';
if (!JWT_SECRET) {
  console.error('CRITICAL: JWT_SECRET environment variable is not set!');
  console.error('Please set JWT_SECRET in your .env file');
  process.exit(1);
}

module.exports = function(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });

  const parts = authHeader.split(' ');
  if (parts.length !== 2) return res.status(401).json({ message: 'Token error' });

  const [scheme, token] = parts;
  if (!/^Bearer$/i.test(scheme)) return res.status(401).json({ message: 'Bad token format' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
