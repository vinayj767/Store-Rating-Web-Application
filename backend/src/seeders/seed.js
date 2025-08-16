const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

// Database configuration
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE || './database.sqlite',
  logging: console.log
});

// Parse command line arguments
const args = process.argv.slice(2);
const isUndo = args.includes('--undo');

// Seeder runner
async function runSeeders() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Get all seeder files
    const seederFiles = fs.readdirSync(__dirname)
      .filter(file => file.endsWith('.js') && file !== 'seed.js')
      .sort();

    console.log(`Found ${seederFiles.length} seeder files.`);

    if (isUndo) {
      // Run down methods in reverse order
      console.log('\nReverting seeders...');
      for (const file of seederFiles.reverse()) {
        console.log(`\nReverting seeder: ${file}`);
        const seeder = require(path.join(__dirname, file));
        
        if (seeder.down) {
          await seeder.down(sequelize.getQueryInterface(), Sequelize);
          console.log(`✓ Seeder ${file} reverted successfully.`);
        } else {
          console.log(`⚠ Seeder ${file} has no 'down' method.`);
        }
      }
      console.log('\n✓ All seeders reverted successfully!');
    } else {
      // Run up methods
      console.log('\nRunning seeders...');
      for (const file of seederFiles) {
        console.log(`\nRunning seeder: ${file}`);
        const seeder = require(path.join(__dirname, file));
        
        if (seeder.up) {
          await seeder.up(sequelize.getQueryInterface(), Sequelize);
          console.log(`✓ Seeder ${file} completed successfully.`);
        } else {
          console.log(`⚠ Seeder ${file} has no 'up' method.`);
        }
      }
      console.log('\n✓ All seeders completed successfully!');
    }

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeders
runSeeders();