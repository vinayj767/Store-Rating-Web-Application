const { Op } = require('sequelize');
const { Store, User } = require('../models');

class StoreService {
  // Find all stores with pagination, sorting, and filtering
  static async findAll({ page = 1, limit = 10, sort = 'created_at', order = 'desc', search }) {
    const offset = (page - 1) * limit;
    
    const where = search ? {
      [Op.or]: [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ]
    } : {};
    
    const stores = await Store.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sort, order.toUpperCase()]],
      include: [{ model: User, as: 'owner' }]
    });
    
    return {
      stores: stores.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: stores.count,
        pages: Math.ceil(stores.count / limit)
      }
    };
  }

  // Find store by ID
  static async findById(id) {
    return await Store.findByPk(id, { include: [{ model: User, as: 'owner' }] });
  }

  // Create store
  static async create(storeData) {
    return await Store.create(storeData);
  }

  // Update store
  static async update(id, storeData) {
    const [updated] = await Store.update(storeData, { where: { id } });
    if (updated) {
      return await Store.findByPk(id, { include: [{ model: User, as: 'owner' }] });
    }
    return null;
  }

  // Delete store
  static async delete(id) {
    return await Store.destroy({ where: { id } });
  }
}

module.exports = StoreService;