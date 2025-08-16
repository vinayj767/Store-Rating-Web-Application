const userService = require('../services/userService');

class UserController {
  // Get all users with filtering/sorting
  static async getAllUsers(req, res) {
    try {
      const { page = 1, limit = 10, sort = 'created_at', order = 'desc', search } = req.query;
      const users = await userService.findAll({ page, limit, sort, order, search });
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Get user by ID
  static async getUserById(req, res) {
    try {
      const user = await userService.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Update user (Admin only)
  static async updateUser(req, res) {
    try {
      const user = await userService.update(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Delete user (Admin only)
  static async deleteUser(req, res) {
    try {
      const deleted = await userService.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json({ message: 'User deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = UserController;