# Database Migration and Seeding Setup Guide

This guide explains how to run database migrations and seeders for the Store Rating application.

## Prerequisites

Before running migrations and seeders, ensure you have:
1. PostgreSQL database installed and running
2. Database credentials configured in `.env` file
3. Node.js and npm installed
4. Dependencies installed via `npm install`

## Database Configuration

Configure your database connection in the `.env` file:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=store_rating_db
DB_USER=postgres
DB_PASSWORD=your_password
```

## Running Migrations

Migrations are used to create and update database tables.

### Using npm scripts:
```bash
# Run all pending migrations
npm run migrate

# Or run migrations directly
node src/migrations/migrate.js
```

### Manual migration execution:
```bash
# Create a new migration file
npx sequelize-cli migration:generate --name create-table-name

# Run migrations
npx sequelize-cli db:migrate
```

## Running Seeders

Seeders are used to populate the database with test data.

### Using npm scripts:
```bash
# Run all seeders
npm run seed

# Or run seeders directly
node src/seeders/seed.js
```

## Migration and Seeder Structure

### Migrations
Migration files are located in `backend/src/migrations/` and follow the naming convention:
`YYYYMMDDHHMMSS-create-table-name.js`

Each migration file contains:
- `up` function: Creates/updates database schema
- `down` function: Reverts the changes

### Seeders
Seeder files are located in `backend/src/seeders/` and follow the naming convention:
`YYYYMMDDHHMMSS-seed-table-name.js`

Each seeder file contains:
- `up` function: Inserts test data
- `down` function: Removes test data

## Test Data Structure

### Users (16 total users)

#### Admin Users (2)
- **System Administrator**: admin@store-rating.com (Password: Admin@123)
- **Secondary Admin**: admin2@store-rating.com (Password: Admin@123)

#### Regular Users (6)
- **John Doe**: john.doe@example.com (Password: User@123)
- **Jane Smith**: jane.smith@example.com (Password: User@123)
- **Bob Johnson**: bob.johnson@example.com (Password: User@123)
- **Alice Williams**: alice.williams@example.com (Password: User@123)
- **Charlie Brown**: charlie.brown@example.com (Password: User@123)
- **Diana Prince**: diana.prince@example.com (Password: User@123)

#### Store Owners (5)
- **Michael Store Owner**: michael.owner@stores.com (Password: Owner@123) - Owns electronics stores
- **Sarah Restaurant Owner**: sarah.owner@restaurants.com (Password: Owner@123) - Owns restaurants
- **David Boutique Owner**: david.owner@boutiques.com (Password: Owner@123) - Owns fashion stores
- **Emma Cafe Owner**: emma.owner@cafes.com (Password: Owner@123) - Owns cafes and bakeries
- **Robert Market Owner**: robert.owner@markets.com (Password: Owner@123) - Owns grocery stores

#### Test Users (3)
- **Test User One**: test1@test.com (Password: Test@123)
- **Test User Two**: test2@test.com (Password: Test@123)
- **Test Owner**: testowner@test.com (Password: Test@123)

### Stores (16 total stores)

#### Electronics (2 stores - Owner: Michael)
- Tech Electronics Store
- Mobile World

#### Restaurants (3 stores - Owner: Sarah)
- Bella Vista Restaurant
- Pizza Palace
- Sushi Zen

#### Fashion (2 stores - Owner: David)
- Fashion Forward Boutique
- Elegant Threads

#### Cafes & Bakeries (3 stores - Owner: Emma)
- Morning Brew Cafe
- Artisan Coffee House
- Sweet Dreams Bakery

#### Grocery (3 stores - Owner: Robert)
- Fresh Market Grocery
- Organic Harvest
- Corner Convenience Store

#### Test Stores (3 stores - Owner: Test Owner)
- Test Store Alpha
- Test Store Beta
- Test Store Gamma

### Ratings (50+ ratings)
- Comprehensive ratings across all stores
- Rating distribution:
  - 5-star ratings: High-quality stores like Morning Brew Cafe, Bella Vista Restaurant
  - 4-star ratings: Good stores with minor issues
  - 3-star ratings: Average stores
  - 2-star ratings: Below average stores
  - 1-star ratings: Test stores for testing poor ratings
- Each user can rate a store only once (enforced by unique constraint)
- Popular stores have multiple ratings from different users

## Troubleshooting

### Common Issues
1. **Database connection errors**: Verify database credentials in `.env`
2. **Migration errors**: Check migration files for syntax errors
3. **Seeding errors**: Ensure foreign key relationships are correct

### Resetting Database
To reset the database:
```bash
# Drop all tables
npx sequelize-cli db:drop

# Recreate database
npx sequelize-cli db:create

# Run migrations
npm run migrate

# Run seeders
npm run seed