const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const salt = await bcrypt.genSalt(10);
    
    // Hash passwords for different user types
    const adminPassword = await bcrypt.hash('Admin@123', salt);
    const userPassword = await bcrypt.hash('User@123', salt);
    const ownerPassword = await bcrypt.hash('Owner@123', salt);
    const testPassword = await bcrypt.hash('Test@123', salt);

    await queryInterface.bulkInsert('users', [
      // Admin users
      {
        name: 'System Administrator',
        email: 'admin@store-rating.com',
        address: '100 Admin Plaza, City Center, Metro City 10001',
        password_hash: adminPassword,
        role: 'admin',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Secondary Admin',
        email: 'admin2@store-rating.com',
        address: '101 Admin Plaza, City Center, Metro City 10001',
        password_hash: adminPassword,
        role: 'admin',
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Regular users
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        address: '123 Main Street, Suburbia, Metro City 10002',
        password_hash: userPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        address: '456 Oak Avenue, Downtown, Metro City 10003',
        password_hash: userPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        address: '789 Pine Road, Westside, Metro City 10004',
        password_hash: userPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Alice Williams',
        email: 'alice.williams@example.com',
        address: '321 Elm Street, Eastside, Metro City 10005',
        password_hash: userPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Charlie Brown',
        email: 'charlie.brown@example.com',
        address: '654 Maple Drive, Northside, Metro City 10006',
        password_hash: userPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Diana Prince',
        email: 'diana.prince@example.com',
        address: '987 Cedar Lane, Southside, Metro City 10007',
        password_hash: userPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Store owners
      {
        name: 'Michael Store Owner',
        email: 'michael.owner@stores.com',
        address: '200 Business Park, Commercial District, Metro City 10008',
        password_hash: ownerPassword,
        role: 'store_owner',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Sarah Restaurant Owner',
        email: 'sarah.owner@restaurants.com',
        address: '201 Business Park, Commercial District, Metro City 10008',
        password_hash: ownerPassword,
        role: 'store_owner',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'David Boutique Owner',
        email: 'david.owner@boutiques.com',
        address: '202 Business Park, Commercial District, Metro City 10008',
        password_hash: ownerPassword,
        role: 'store_owner',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Emma Cafe Owner',
        email: 'emma.owner@cafes.com',
        address: '203 Business Park, Commercial District, Metro City 10008',
        password_hash: ownerPassword,
        role: 'store_owner',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Robert Market Owner',
        email: 'robert.owner@markets.com',
        address: '204 Business Park, Commercial District, Metro City 10008',
        password_hash: ownerPassword,
        role: 'store_owner',
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Test users for development
      {
        name: 'Test User One',
        email: 'test1@test.com',
        address: '999 Test Street, Test District, Test City 99999',
        password_hash: testPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Test User Two',
        email: 'test2@test.com',
        address: '999 Test Street, Test District, Test City 99999',
        password_hash: testPassword,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Test Owner',
        email: 'testowner@test.com',
        address: '999 Test Street, Test District, Test City 99999',
        password_hash: testPassword,
        role: 'store_owner',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
  }
};