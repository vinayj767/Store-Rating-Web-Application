const User = require('./userModel');
const Store = require('./storeModel');
const Rating = require('./ratingModel');

// Define associations
// User - Store relationships
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });
User.hasMany(Store, { foreignKey: 'owner_id', as: 'stores' });

// User - Rating relationships
Rating.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(Rating, { foreignKey: 'user_id', as: 'ratings' });

// Store - Rating relationships
Rating.belongsTo(Store, { foreignKey: 'store_id', as: 'store' });
Store.hasMany(Rating, { foreignKey: 'store_id', as: 'ratings' });

// Unique constraint for user-store rating
Rating.prototype.uniqueKey = function() {
  return `${this.user_id}-${this.store_id}`;
};

module.exports = {
  User,
  Store,
  Rating
};
