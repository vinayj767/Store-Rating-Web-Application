const { Op } = require('sequelize');
const { User } = require('../models');

class UserService {
  // Find all users with pagination, sorting, and filtering
  static async findAll({ page = 1, limit = 10, sort = 'created_at', order = 'desc', search }) {
    const offset = (page - 1) * limit;
    
    const where = search ? {
      [Op.or]: [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { role: { [Op.like]: `%${search}%` } }
      ]
    } : {};
    
    const users = await User.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sort, order.toUpperCase()]]
    });
    
    return {
      users: users.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: users.count,
        pages: Math.ceil(users.count / limit)
      }
    };
  }

  // Find user by ID
  static async findById(id) {
    return await User.findByPk(id);
  }

  // Update user
  static async update(id, userData) {
    const [updated] = await User.update(userData, { where: { id } });
    if (updated) {
      return await User.findByPk(id);
    }
    return null;
  }

  // Delete user
  static async delete(id) {
    return await User.destroy({ where: { id } });
  }
}

module.exports = UserService;