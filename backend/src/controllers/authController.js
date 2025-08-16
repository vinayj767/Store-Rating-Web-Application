const AuthService = require('../services/authService');
const { User } = require('../models');

class AuthController {
  // Register user
  static async register(req, res) {
    try {
      const { name, email, address, password, role } = req.body;
      
      // Check if user already exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
      }
      
      // Register user
      const userData = { name, email, address, password, role: role || 'user' };
      const { user, token } = await AuthService.register(userData);
      
      res.status(201).json({
        message: 'User registered successfully',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body;
      
      // Login user
      const { user, token } = await AuthService.login(email, password);
      
      res.json({
        message: 'Login successful',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      });
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  }

  // Get current user
  static async getCurrentUser(req, res) {
    try {
      res.json({
        user: {
          id: req.user.id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role,
          address: req.user.address
        }
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = AuthController;