const storeService = require('../services/storeService');

class StoreController {
  // Get all stores with filtering/sorting
  static async getAllStores(req, res) {
    try {
      const { page = 1, limit = 10, sort = 'created_at', order = 'desc', search } = req.query;
      const stores = await storeService.findAll({ page, limit, sort, order, search });
      res.json(stores);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Get store by ID
  static async getStoreById(req, res) {
    try {
      const store = await storeService.findById(req.params.id);
      if (!store) {
        return res.status(404).json({ error: 'Store not found' });
      }
      res.json(store);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Create store (Admin/Store Owner)
  static async createStore(req, res) {
    try {
      // If user is not admin, set owner_id to current user
      if (req.user.role !== 'admin') {
        req.body.owner_id = req.user.id;
      }
      const store = await storeService.create(req.body);
      res.status(201).json(store);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Update store (Admin/Store Owner)
  static async updateStore(req, res) {
    try {
      // Check if user can update this store
      const store = await storeService.findById(req.params.id);
      if (!store) {
        return res.status(404).json({ error: 'Store not found' });
      }
      
      // Admin can update any store, store owner can update their own store
      if (req.user.role !== 'admin' && store.owner_id !== req.user.id) {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      const updatedStore = await storeService.update(req.params.id, req.body);
      res.json(updatedStore);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Delete store (Admin only)
  static async deleteStore(req, res) {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied. Admin only.' });
      }
      
      const deleted = await storeService.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Store not found' });
      }
      res.json({ message: 'Store deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = StoreController;