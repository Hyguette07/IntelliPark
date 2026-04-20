# Parking Management System

A complete full-stack Parking Management System built with Node.js, Express, MongoDB, React, Vite, Bootstrap, JWT authentication, and Swagger UI.

## Features

- User registration and login with JWT authentication
- Protected parking entry and exit operations
- Automatic billing at `$2` per hour by default
- Live vacant-space tracking with default capacity of `50`
- Entered and exited vehicle reports with date-time filters
- Paginated records for parking entries, users, and parking spaces
- Admin-only user and parking-space management endpoints
- Validation, error handling, logging, CORS, Helmet, and rate limiting
- Responsive frontend with signup, login, dashboard, entry, exit, reports, and records pages
- Swagger API documentation at `/api-docs`

## Project Structure

```text
RESTFUL practical/
├── backend/
└── frontend/
```

## Backend Setup

1. Open a terminal in `backend`
2. Install dependencies with `npm install`
3. Create `.env` from `.env.example`
4. Start the API with `npm run dev`

### Backend Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/parking_management
JWT_SECRET=replace_with_a_secure_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
PARKING_CAPACITY=50
PARKING_RATE_PER_HOUR=2
```

## Frontend Setup

1. Open a terminal in `frontend`
2. Install dependencies with `npm install`
3. Create `.env` from `.env.example`
4. Start the UI with `npm run dev`

### Frontend Environment Variables

```env
VITE_API_URL=http://localhost:5000/api
```

## API Docs

- Swagger UI: `http://localhost:5000/api-docs`

## Key API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/parking/entry`
- `PUT /api/parking/exit/:entryId`
- `GET /api/parking/vacant-spaces`
- `GET /api/parking/active`
- `GET /api/reports/exited?from=&to=&page=&limit=`
- `GET /api/reports/entered?from=&to=&page=&limit=`
- `GET /api/entries?page=&limit=&status=`
- `GET /api/users?page=&limit=` admin only
- `GET /api/spaces?page=&limit=`

## Signup Page Design

- Figma link: Implemented directly in the React app based on the design brief, with a polished responsive hero-style signup screen in [frontend/src/pages/SignupPage.jsx](/c:/Users/user/Downloads/NE%20preparation/RESTFUL%20practical/frontend/src/pages/SignupPage.jsx) and [frontend/src/styles/global.css](/c:/Users/user/Downloads/NE%20preparation/RESTFUL%20practical/frontend/src/styles/global.css)

## Notes

- The first registered user is automatically assigned the `admin` role.
- Parking spaces are auto-seeded up to the configured capacity on server start.
- Vacant spaces are computed from active parked entries.
- One active parked car per user is enforced.
