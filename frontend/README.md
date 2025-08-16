# Store Rating Frontend

This is the frontend application for the Store Rating web application built with React.js and TailwindCSS.

## Features

- User authentication (login/signup)
- Role-based dashboards (Admin, User, Store Owner)
- Store browsing and rating
- Store management
- User management

## Tech Stack

- React.js
- React Router
- TailwindCSS
- Axios
- React Icons
- React Toastify

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Build for production:
   ```
   npm run build
   ```

## Project Structure

```
/frontend
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── auth/
│   │   ├── admin/
│   │   ├── user/
│   │   └── owner/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   ├── assets/
│   ├── App.js
│   ├── index.js
│   └── routes/
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
REACT_APP_API_BASE_URL=http://localhost:3001/api
```

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm run build`: Builds the app for production
- `npm test`: Runs the test suite
- `npm run eject`: Ejects the app from Create React App