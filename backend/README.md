# Store Rating Backend

Backend API for the Store Rating Web Application built with Node.js, Express, PostgreSQL, and Sequelize.

## Features

- RESTful API endpoints for users, stores, and ratings
- JWT-based authentication
- Role-based access control (Admin, User, Store Owner)
- PostgreSQL database with Sequelize ORM
- Comprehensive test data seeding
- API documentation with Swagger

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository and navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Configure your database settings in `.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=store_rating_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
```

## Database Setup

### Quick Setup (Recommended)

Run the automated setup script:
```bash
npm run setup
```

This will:
- Check dependencies
- Run all migrations
- Seed the database with test data

### Manual Setup

1. Create the database in PostgreSQL:
```sql
CREATE DATABASE store_rating_db;
```

2. Run migrations:
```bash
npm run migrate
```

3. Seed the database with test data:
```bash
npm run seed
```

### Database Management Commands

```bash
# Run migrations
npm run migrate

# Revert migrations
npm run migrate:undo

# Run seeders
npm run seed

# Revert seeders
npm run seed:undo

# Reset database (revert all, migrate, and seed)
npm run db:reset
```

## Running the Application

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`)

## API Documentation

Once the server is running, access the Swagger documentation at:
```
http://localhost:3000/api-docs
```

## Test Accounts

After seeding the database, you can use these test accounts:

### Admin Account
- Email: `admin@store-rating.com`
- Password: `Admin@123`

### Regular User Accounts
- Email: `john.doe@example.com`
- Password: `User@123`

- Email: `jane.smith@example.com`
- Password: `User@123`

### Store Owner Accounts
- Email: `michael.owner@stores.com`
- Password: `Owner@123`

- Email: `sarah.owner@restaurants.com`
- Password: `Owner@123`

### Test Accounts
- Email: `test1@test.com`
- Password: `Test@123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin only)

### Stores
- `GET /api/stores` - Get all stores
- `GET /api/stores/:id` - Get store by ID
- `POST /api/stores` - Create new store (Store Owner only)
- `PUT /api/stores/:id` - Update store (Owner only)
- `DELETE /api/stores/:id` - Delete store (Owner/Admin only)

### Ratings
- `GET /api/ratings` - Get all ratings
- `GET /api/ratings/store/:storeId` - Get ratings for a store
- `POST /api/ratings` - Create new rating (User only)
- `PUT /api/ratings/:id` - Update rating (User who created it)
- `DELETE /api/ratings/:id` - Delete rating (User/Admin)

## Database Schema

### Users Table
- `id` - Primary key
- `name` - User's full name
- `email` - Unique email address
- `address` - User's address
- `password_hash` - Encrypted password
- `role` - User role (admin, user, store_owner)
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Stores Table
- `id` - Primary key
- `name` - Store name
- `email` - Store contact email
- `address` - Store address
- `owner_id` - Foreign key to users table
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Ratings Table
- `id` - Primary key
- `user_id` - Foreign key to users table
- `store_id` - Foreign key to stores table
- `rating_value` - Rating value (1-5)
- `created_at` - Timestamp
- `updated_at` - Timestamp
- Unique constraint on (user_id, store_id)

## Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration files
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Express middleware
│   ├── migrations/     # Database migrations
│   ├── models/         # Sequelize models
│   ├── routes/         # API routes
│   ├── seeders/        # Database seeders
│   ├── services/       # Business logic
│   └── utils/          # Utility functions
├── app.js              # Express app setup
├── server.js           # Server entry point
├── setup-database.js   # Database setup script
├── package.json        # Dependencies
├── .env.example        # Environment variables example
└── README.md           # This file
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify database credentials in `.env`
- Check if the database exists

### Migration Errors
- Check migration file syntax
- Ensure proper Sequelize data types
- Verify foreign key relationships

### Seeding Errors
- Ensure migrations have run successfully
- Check foreign key constraints
- Verify unique constraints

## Development

### Adding New Migrations
```bash
# Create a new migration file manually in src/migrations/
# Follow the naming convention: YYYYMMDDHHMMSS-description.js
```

### Adding New Seeders
```bash
# Create a new seeder file manually in src/seeders/
# Follow the naming convention: YYYYMMDDHHMMSS-seed-description.js
```

## License

This project is part of a coding challenge.