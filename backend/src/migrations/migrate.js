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

// Migration runner
async function runMigrations() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Get all migration files
    const migrationFiles = fs.readdirSync(__dirname)
      .filter(file => file.endsWith('.js') && file !== 'migrate.js')
      .sort();

    console.log(`Found ${migrationFiles.length} migration files.`);

    if (isUndo) {
      // Run down methods in reverse order
      console.log('\nReverting migrations...');
      for (const file of migrationFiles.reverse()) {
        console.log(`\nReverting migration: ${file}`);
        const migration = require(path.join(__dirname, file));
        
        if (migration.down) {
          await migration.down(sequelize.getQueryInterface(), Sequelize);
          console.log(`✓ Migration ${file} reverted successfully.`);
        } else {
          console.log(`⚠ Migration ${file} has no 'down' method.`);
        }
      }
      console.log('\n✓ All migrations reverted successfully!');
    } else {
      // Run up methods
      console.log('\nRunning migrations...');
      for (const file of migrationFiles) {
        console.log(`\nRunning migration: ${file}`);
        const migration = require(path.join(__dirname, file));
        
        if (migration.up) {
          await migration.up(sequelize.getQueryInterface(), Sequelize);
          console.log(`✓ Migration ${file} completed successfully.`);
        } else {
          console.log(`⚠ Migration ${file} has no 'up' method.`);
        }
      }
      console.log('\n✓ All migrations completed successfully!');
    }

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Run migrations
runMigrations();