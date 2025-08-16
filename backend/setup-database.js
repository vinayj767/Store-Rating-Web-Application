#!/usr/bin/env node

const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const readline = require('readline');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupDatabase() {
  console.log('===========================================');
  console.log('   Store Rating Database Setup Script');
  console.log('===========================================\n');

  try {
    // Check if .env file exists
    const fs = require('fs');
    const envPath = path.join(__dirname, '.env');
    
    if (!fs.existsSync(envPath)) {
      console.log('⚠️  .env file not found!');
      console.log('Please create a .env file from .env.example and configure your database settings.\n');
      
      const createEnv = await question('Would you like to create .env from .env.example now? (y/n): ');
      
      if (createEnv.toLowerCase() === 'y') {
        const envExamplePath = path.join(__dirname, '.env.example');
        const envContent = fs.readFileSync(envExamplePath, 'utf8');
        fs.writeFileSync(envPath, envContent);
        console.log('✓ .env file created. Please edit it with your database credentials.\n');
        process.exit(0);
      } else {
        process.exit(1);
      }
    }

    console.log('This script will:\n');
    console.log('1. Run all database migrations');
    console.log('2. Seed the database with test data\n');
    
    const proceed = await question('Do you want to proceed? (y/n): ');
    
    if (proceed.toLowerCase() !== 'y') {
      console.log('Setup cancelled.');
      process.exit(0);
    }

    // Install dependencies if needed
    console.log('\n📦 Checking dependencies...');
    try {
      require('sequelize');
      require('pg');
      require('bcryptjs');
      console.log('✓ Dependencies are installed\n');
    } catch (error) {
      console.log('Installing dependencies...');
      const { stdout, stderr } = await execAsync('npm install');
      if (stderr && !stderr.includes('warning')) {
        throw new Error(stderr);
      }
      console.log('✓ Dependencies installed\n');
    }

    // Run migrations
    console.log('🔄 Running migrations...');
    const migrationResult = await execAsync('node src/migrations/migrate.js');
    console.log(migrationResult.stdout);
    console.log('✓ Migrations completed\n');

    // Ask about seeding
    const seedData = await question('Do you want to seed the database with test data? (y/n): ');
    
    if (seedData.toLowerCase() === 'y') {
      console.log('\n🌱 Seeding database...');
      const seedResult = await execAsync('node src/seeders/seed.js');
      console.log(seedResult.stdout);
      console.log('✓ Database seeded successfully\n');
    }

    console.log('===========================================');
    console.log('✅ Database setup completed successfully!');
    console.log('===========================================\n');
    
    console.log('Test Accounts:');
    console.log('-------------');
    console.log('Admin:    admin@store-rating.com / Admin@123');
    console.log('User:     john.doe@example.com / User@123');
    console.log('Owner:    michael.owner@stores.com / Owner@123\n');
    
    console.log('You can now start the server with: npm start');
    
  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    console.error('\nPlease check:');
    console.error('1. PostgreSQL is running');
    console.error('2. Database credentials in .env are correct');
    console.error('3. Database specified in .env exists\n');
    process.exit(1);
  } finally {
    rl.close();
  }
}

// Handle cleanup
process.on('SIGINT', () => {
  console.log('\n\nSetup interrupted.');
  rl.close();
  process.exit(0);
});

// Run the setup
setupDatabase();