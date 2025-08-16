# Store Rating Web Application 

Welcome to the **Store Rating Web Application**!  
This is a full-stack project I built to let users browse, rate, and review different stores. It’s powered by a **Node.js/Express backend** with a solid REST API, and a clean, responsive **React.js frontend**.

The app supports multiple roles — **Admins**, **Users**, and **Store Owners** — each with their own permissions and features.

---
###  Environment Setup

Before running the project, create a `.env` file in the `/backend` folder.  
You can copy the sample from `.env.example`:

```bash
cp .env.example .env
### 1. Backend Setup
```bash
# Go to backend folder
cd backend

# Install dependencies
npm install

# Reset & seed database
npm run db:reset

# Start dev server (runs on port 3000)
npm run dev

### Frontend Setup
# Open a new terminal and go to frontend
cd frontend

# Install dependencies
npm install

# Start React dev server (runs on port 3001)
npm start



## Key Features

Here’s a quick overview of what this application offers:

### Backend
- **Full REST API**: CRUD operations for users, stores, and ratings.  
- **Authentication & Security**: JWT-based authentication, bcrypt-hashed passwords.  
- **Role-based Access**: Different permissions for Admins, Users, and Store Owners.  
- **Validation & Error Handling**: Strong input checks and descriptive error responses.  
- **SQLite + Sequelize ORM**: Easy setup, with properly defined relationships.  
- **Swagger Docs**: Interactive API documentation at `http://localhost:3000/api-docs`.

### Frontend
- **Modern UI**: Built with React functional components and hooks.  
- **Responsive Design**: Styled with TailwindCSS for smooth layouts on all devices.  
- **Protected Routes**: Client-side routing with React Router.  
- **API Communication**: Axios handles requests, including JWT token management.  
- **User Feedback**: Toast notifications via React Toastify.  

---

## Tech Stack

| Backend | Frontend |
| ------- | -------- |
| Node.js | React.js |
| Express.js | Tailwind CSS |
| SQLite | React Router |
| Sequelize | Axios |
| JWT | React Toastify |
| Swagger | React Icons |

---

## Running the Application

### Prerequisites
- Install [Node.js](https://nodejs.org/) (includes npm).

### 1. Backend Setup
```bash
# Go to backend folder
cd backend

# Install dependencies
npm install

# Reset & seed database
npm run db:reset

# Start dev server (runs on port 3000)
npm run dev

# Command to start Frontend
# Open a new terminal and go to frontend
cd frontend

# Install dependencies
npm install

# Start React dev server (runs on port 3001)
npm start

Application URLs

Frontend → http://localhost:3001

Backend API → http://localhost:3000

Swagger Docs → http://localhost:3000/api-docs

API Health Check → http://localhost:3000/health

Test Accounts
Admins

admin@store-rating.com / Admin@123

admin2@store-rating.com / Admin@123

Users

john.doe@example.com / User@123

jane.smith@example.com / User@123

bob.johnson@example.com / User@123

Store Owners

michael.owner@stores.com / Owner@123

sarah.owner@restaurants.com / Owner@123

david.owner@boutiques.com / Owner@123

API Endpoints Summary
Auth

POST /api/auth/signup → Register user

POST /api/auth/login → Login

Users (Admin only)

GET /api/users → List all users

GET /api/users/:id → Get user by ID

PUT /api/users/:id → Update user

DELETE /api/users/:id → Delete user

Stores

GET /api/stores → List all stores

GET /api/stores/:id → Get store details

POST /api/stores → Create store (Admin/Owner)

PUT /api/stores/:id → Update store (Admin/Owner)

DELETE /api/stores/:id → Delete store (Admin only)

Ratings

GET /api/ratings → Get all ratings (Admin only)

GET /api/stores/:storeId/ratings → Get ratings for a store

POST /api/stores/:storeId/ratings → Add/update rating

DELETE /api/ratings/:id → Delete rating

Security Highlights

Passwords hashed with bcrypt

JWT for authentication

Role-based access on all endpoints

Input validation (frontend + backend)

Sequelize ORM → prevents SQL injection

Security headers via Helmet.js

Properly configured CORS

 Development Notes

Uses SQLite, so no need for extra DB setup.

Hot Reloading is enabled for both backend & frontend.

Pre-seeded database with:

16 users (admins, users, store owners)

16 sample stores

47 sample ratings

 Troubleshooting

Port issues → Check ports 3000 (backend) and 3001 (frontend).

Database issues → Delete database.sqlite in /backend and run npm run db:reset.

API errors → Use Swagger docs (/api-docs) to test endpoints.