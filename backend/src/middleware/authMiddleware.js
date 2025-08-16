const jwt = require('jsonwebtoken');
const { User } = require('../models');

const auth = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token, authorization denied' });
    }
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({ error: 'Token is not valid' });
    }
    
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token is not valid' });
  }
};

// Admin only middleware
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' });
  }
  next();
};

// Store owner only middleware
const storeOwnerOnly = (req, res, next) => {
  if (req.user.role !== 'store_owner') {
    return res.status(403).json({ error: 'Access denied. Store owner only.' });
  }
  next();
};

// Admin or store owner middleware
const adminOrStoreOwner = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'store_owner') {
    return res.status(403).json({ error: 'Access denied. Admin or store owner only.' });
  }
  next();
};

module.exports = {
  auth,
  adminOnly,
  storeOwnerOnly,
  adminOrStoreOwner
};