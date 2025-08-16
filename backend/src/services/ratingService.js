const { Op } = require('sequelize');
const { Rating, User, Store } = require('../models');

class RatingService {
  // Find all ratings with pagination and sorting
  static async findAll({ page = 1, limit = 10, sort = 'created_at', order = 'desc' }) {
    const offset = (page - 1) * limit;
    
    const ratings = await Rating.findAndCountAll({
      limit,
      offset,
      order: [[sort, order.toUpperCase()]],
      include: [
        { model: User, as: 'user', attributes: ['name', 'email'] },
        { model: Store, as: 'store', attributes: ['name'] }
      ]
    });
    
    return {
      ratings: ratings.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: ratings.count,
        pages: Math.ceil(ratings.count / limit)
      }
    };
  }

  // Find ratings by store
  static async findByStore(storeId) {
    return await Rating.findAll({
      where: { store_id: storeId },
      include: [{ model: User, as: 'user', attributes: ['name'] }]
    });
  }

  // Find ratings by user
  static async findByUser(userId) {
    return await Rating.findAll({
      where: { user_id: userId },
      include: [{ model: Store, as: 'store', attributes: ['name'] }]
    });
  }

  // Find rating by ID
  static async findById(id) {
    return await Rating.findByPk(id);
  }

  // Create or update rating
  static async createOrUpdate(ratingData) {
    // Check if rating already exists
    const existingRating = await Rating.findOne({
      where: {
        user_id: ratingData.user_id,
        store_id: ratingData.store_id
      }
    });
    
    if (existingRating) {
      // Update existing rating
      await Rating.update(ratingData, {
        where: { id: existingRating.id }
      });
      return await Rating.findByPk(existingRating.id);
    } else {
      // Create new rating
      return await Rating.create(ratingData);
    }
  }

  // Update rating
  static async update(id, ratingData) {
    const [updated] = await Rating.update(ratingData, { where: { id } });
    if (updated) {
      return await Rating.findByPk(id);
    }
    return null;
  }

  // Delete rating
  static async delete(id) {
    return await Rating.destroy({ where: { id } });
  }
}

module.exports = RatingService;