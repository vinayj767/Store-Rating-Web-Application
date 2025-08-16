module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('ratings', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      store_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'stores',
          key: 'id'
        }
      },
      rating_value: {
        type: Sequelize.INTEGER,
        validate: {
          min: 1,
          max: 5
        }
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
    
    // Add unique constraint for user_id and store_id
    await queryInterface.addConstraint('ratings', {
      fields: ['user_id', 'store_id'],
      type: 'unique',
      name: 'unique_user_store_rating'
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint('ratings', 'unique_user_store_rating');
    await queryInterface.dropTable('ratings');
  }
};