const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      console.log('[MIDDLEWARE] No token provided');
      return res.status(401).json({ message: 'No token provided' });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (tokenError) {
      console.log('[MIDDLEWARE] Invalid token:', tokenError.message);
      return res.status(401).json({ message: 'Invalid token' });
    }

    // Find user
    let user;
    try {
      user = await User.findById(decoded.userId);
    } catch (dbError) {
      console.error('[MIDDLEWARE] Database error finding user:', dbError.message);
      return res.status(500).json({ 
        message: 'Database error: unable to verify user',
        error: dbError.message 
      });
    }

    if (!user) {
      console.log('[MIDDLEWARE] User not found for token');
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('[MIDDLEWARE] Unexpected error in auth:', error.message);
    res.status(401).json({ message: 'Authentication failed', error: error.message });
  }
};

const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      console.log('[MIDDLEWARE] User not authenticated');
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!roles.includes(req.user.role)) {
      console.log(`[MIDDLEWARE] Insufficient permissions. User role: ${req.user.role}, Required: ${roles.join(',')}`);
      return res.status(403).json({ message: 'Insufficient permissions' });
    }

    next();
  };
};

module.exports = { auth, requireRole };