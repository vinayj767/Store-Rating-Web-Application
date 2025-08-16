module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('stores', [
      // Stores owned by Michael Store Owner (ID: 9)
      {
        name: 'Tech Electronics Store',
        email: 'tech@electronics.com',
        address: '100 Tech Avenue, Electronics District, Metro City 20001',
        owner_id: 9,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Mobile World',
        email: 'info@mobileworld.com',
        address: '102 Tech Avenue, Electronics District, Metro City 20001',
        owner_id: 9,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Stores owned by Sarah Restaurant Owner (ID: 10)
      {
        name: 'Bella Vista Restaurant',
        email: 'reservations@bellavista.com',
        address: '200 Culinary Street, Food District, Metro City 20002',
        owner_id: 10,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Pizza Palace',
        email: 'orders@pizzapalace.com',
        address: '202 Culinary Street, Food District, Metro City 20002',
        owner_id: 10,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Sushi Zen',
        email: 'booking@sushizen.com',
        address: '204 Culinary Street, Food District, Metro City 20002',
        owner_id: 10,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Stores owned by David Boutique Owner (ID: 11)
      {
        name: 'Fashion Forward Boutique',
        email: 'style@fashionforward.com',
        address: '300 Style Boulevard, Fashion District, Metro City 20003',
        owner_id: 11,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Elegant Threads',
        email: 'info@elegantthreads.com',
        address: '302 Style Boulevard, Fashion District, Metro City 20003',
        owner_id: 11,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Stores owned by Emma Cafe Owner (ID: 12)
      {
        name: 'Morning Brew Cafe',
        email: 'hello@morningbrew.com',
        address: '400 Coffee Lane, Cafe District, Metro City 20004',
        owner_id: 12,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Artisan Coffee House',
        email: 'contact@artisancoffee.com',
        address: '402 Coffee Lane, Cafe District, Metro City 20004',
        owner_id: 12,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Sweet Dreams Bakery',
        email: 'orders@sweetdreams.com',
        address: '404 Coffee Lane, Cafe District, Metro City 20004',
        owner_id: 12,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Stores owned by Robert Market Owner (ID: 13)
      {
        name: 'Fresh Market Grocery',
        email: 'info@freshmarket.com',
        address: '500 Market Square, Grocery District, Metro City 20005',
        owner_id: 13,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Organic Harvest',
        email: 'contact@organicharvest.com',
        address: '502 Market Square, Grocery District, Metro City 20005',
        owner_id: 13,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Corner Convenience Store',
        email: 'help@cornerstore.com',
        address: '504 Market Square, Grocery District, Metro City 20005',
        owner_id: 13,
        created_at: new Date(),
        updated_at: new Date()
      },
      
      // Test stores owned by Test Owner (ID: 16)
      {
        name: 'Test Store Alpha',
        email: 'alpha@teststore.com',
        address: '999 Test Plaza, Test District, Test City 99999',
        owner_id: 16,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Test Store Beta',
        email: 'beta@teststore.com',
        address: '999 Test Plaza, Test District, Test City 99999',
        owner_id: 16,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Test Store Gamma',
        email: 'gamma@teststore.com',
        address: '999 Test Plaza, Test District, Test City 99999',
        owner_id: 16,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('stores', null, {});
  }
};