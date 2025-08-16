const ratingService = require('../services/ratingService');

class RatingController {
  // Get all ratings (Admin only)
  static async getAllRatings(req, res) {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied. Admin only.' });
      }
      
      const { page = 1, limit = 10, sort = 'created_at', order = 'desc' } = req.query;
      const ratings = await ratingService.findAll({ page, limit, sort, order });
      res.json(ratings);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Get ratings for a store
  static async getRatingsByStore(req, res) {
    try {
      const ratings = await ratingService.findByStore(req.params.id);
      res.json(ratings);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Get ratings by user
  static async getRatingsByUser(req, res) {
    try {
      const ratings = await ratingService.findByUser(req.params.id);
      res.json(ratings);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Create/update rating (User)
  static async createOrUpdateRating(req, res) {
    try {
      // Set user_id to current user
      req.body.user_id = req.user.id;
      req.body.store_id = req.params.id;
      
      const rating = await ratingService.createOrUpdate(req.body);
      res.status(201).json(rating);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Update rating (User who created it)
  static async updateRating(req, res) {
    try {
      // Check if user can update this rating
      const rating = await ratingService.findById(req.params.id);
      if (!rating) {
        return res.status(404).json({ error: 'Rating not found' });
      }
      
      if (rating.user_id !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      const updatedRating = await ratingService.update(req.params.id, req.body);
      res.json(updatedRating);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Delete rating (User who created it/Admin)
  static async deleteRating(req, res) {
    try {
      // Check if user can delete this rating
      const rating = await ratingService.findById(req.params.id);
      if (!rating) {
        return res.status(404).json({ error: 'Rating not found' });
      }
      
      if (rating.user_id !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      const deleted = await ratingService.delete(req.params.id);
      res.json({ message: 'Rating deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = RatingController;