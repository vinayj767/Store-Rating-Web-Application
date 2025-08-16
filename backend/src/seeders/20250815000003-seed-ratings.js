module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('ratings', [
      // Ratings for Tech Electronics Store (Store ID: 1)
      {
        user_id: 3,  // John Doe
        store_id: 1,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 4,  // Jane Smith
        store_id: 1,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 1,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 1,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Mobile World (Store ID: 2)
      {
        user_id: 3,  // John Doe
        store_id: 2,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 7,  // Charlie Brown
        store_id: 2,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 8,  // Diana Prince
        store_id: 2,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Bella Vista Restaurant (Store ID: 3)
      {
        user_id: 3,  // John Doe
        store_id: 3,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 4,  // Jane Smith
        store_id: 3,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 3,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 3,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 7,  // Charlie Brown
        store_id: 3,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Pizza Palace (Store ID: 4)
      {
        user_id: 3,  // John Doe
        store_id: 4,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 4,  // Jane Smith
        store_id: 4,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 8,  // Diana Prince
        store_id: 4,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Sushi Zen (Store ID: 5)
      {
        user_id: 4,  // Jane Smith
        store_id: 5,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 5,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 5,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Fashion Forward Boutique (Store ID: 6)
      {
        user_id: 4,  // Jane Smith
        store_id: 6,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 6,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 8,  // Diana Prince
        store_id: 6,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Elegant Threads (Store ID: 7)
      {
        user_id: 3,  // John Doe
        store_id: 7,
        rating_value: 2,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 4,  // Jane Smith
        store_id: 7,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Morning Brew Cafe (Store ID: 8)
      {
        user_id: 3,  // John Doe
        store_id: 8,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 4,  // Jane Smith
        store_id: 8,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 8,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 8,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 7,  // Charlie Brown
        store_id: 8,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 8,  // Diana Prince
        store_id: 8,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Artisan Coffee House (Store ID: 9)
      {
        user_id: 3,  // John Doe
        store_id: 9,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 9,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 7,  // Charlie Brown
        store_id: 9,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Sweet Dreams Bakery (Store ID: 10)
      {
        user_id: 4,  // Jane Smith
        store_id: 10,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 10,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 8,  // Diana Prince
        store_id: 10,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Fresh Market Grocery (Store ID: 11)
      {
        user_id: 3,  // John Doe
        store_id: 11,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 4,  // Jane Smith
        store_id: 11,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 11,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 11,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Organic Harvest (Store ID: 12)
      {
        user_id: 4,  // Jane Smith
        store_id: 12,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 6,  // Alice Williams
        store_id: 12,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 7,  // Charlie Brown
        store_id: 12,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Corner Convenience Store (Store ID: 13)
      {
        user_id: 3,  // John Doe
        store_id: 13,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 5,  // Bob Johnson
        store_id: 13,
        rating_value: 2,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 7,  // Charlie Brown
        store_id: 13,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Test Store Alpha (Store ID: 14)
      {
        user_id: 14,  // Test User One
        store_id: 14,
        rating_value: 5,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 15,  // Test User Two
        store_id: 14,
        rating_value: 4,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Test Store Beta (Store ID: 15)
      {
        user_id: 14,  // Test User One
        store_id: 15,
        rating_value: 3,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 15,  // Test User Two
        store_id: 15,
        rating_value: 2,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Ratings for Test Store Gamma (Store ID: 16)
      {
        user_id: 14,  // Test User One
        store_id: 16,
        rating_value: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        user_id: 15,  // Test User Two
        store_id: 16,
        rating_value: 1,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('ratings', null, {});
  }
};