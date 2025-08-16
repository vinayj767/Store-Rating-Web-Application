module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add index on users.email for faster login queries
    await queryInterface.addIndex('users', ['email'], {
      name: 'idx_users_email',
      unique: true
    });

    // Add index on users.role for filtering by role
    await queryInterface.addIndex('users', ['role'], {
      name: 'idx_users_role'
    });

    // Add index on stores.owner_id for finding stores by owner
    await queryInterface.addIndex('stores', ['owner_id'], {
      name: 'idx_stores_owner_id'
    });

    // Add index on stores.email for unique constraint
    await queryInterface.addIndex('stores', ['email'], {
      name: 'idx_stores_email',
      unique: true
    });

    // Add index on ratings.user_id for finding ratings by user
    await queryInterface.addIndex('ratings', ['user_id'], {
      name: 'idx_ratings_user_id'
    });

    // Add index on ratings.store_id for finding ratings by store
    await queryInterface.addIndex('ratings', ['store_id'], {
      name: 'idx_ratings_store_id'
    });

    // Add composite index on ratings for the unique constraint
    await queryInterface.addIndex('ratings', ['user_id', 'store_id'], {
      name: 'idx_ratings_user_store',
      unique: true
    });

    console.log('✓ Indexes created successfully');
  },

  down: async (queryInterface, Sequelize) => {
    // Remove all indexes
    await queryInterface.removeIndex('users', 'idx_users_email');
    await queryInterface.removeIndex('users', 'idx_users_role');
    await queryInterface.removeIndex('stores', 'idx_stores_owner_id');
    await queryInterface.removeIndex('stores', 'idx_stores_email');
    await queryInterface.removeIndex('ratings', 'idx_ratings_user_id');
    await queryInterface.removeIndex('ratings', 'idx_ratings_store_id');
    await queryInterface.removeIndex('ratings', 'idx_ratings_user_store');

    console.log('✓ Indexes removed successfully');
  }
};