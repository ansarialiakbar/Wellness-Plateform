##       Wellness Session Platform

The Wellness Session Platform is a full-stack web application that allows users to create, manage, and share wellness sessions (e.g., yoga, tai chi, meditation). Users can register, log in, create draft sessions, publish them for public viewing, and manage their own sessions. The application features a responsive frontend built with React and Tailwind CSS, a backend with Node.js/Express, and a MongoDB database for storing user and session data.

## Table of Contents

Features

Tech Stack

Prerequisites

Setup Instructions

Backend Setup

Frontend Setup

MongoDB Atlas Configuration

Frontend Routes

Backend API Documentation

Error Handling

Example Usage

Deployment Notes

Troubleshooting

## Features

**User Authentication**: Register and log in with email and password, secured with JWT.

**Session Management**: Create, edit, save drafts, and publish wellness sessions.

**Public Sessions**: View all published sessions on the dashboard.

**Private Sessions**: Manage personal sessions (drafts and published) via the "My Sessions" page.

**Responsive UI**: Built with Tailwind CSS for a mobile-friendly experience.

**Real-time Feedback**: Toast notifications for actions like login, saving drafts, and publishing.

**Auto-save**: Drafts are automatically saved after 5 seconds of inactivity.

## Tech Stack

**Frontend**: React, React Router, Axios, Tailwind CSS, React Toastify

**Backend**: Node.js, Express, Mongoose, JWT

**Database**: MongoDB (MongoDB Atlas)

**Environment**: dotenv for configuration

**Development**: Vite (frontend), Nodemon (backend)

## Project Structure

``
textWellness-Platform/
├── backend/
│   ├── controllers/
│   │   ├── authController.js        # Handles authentication logic (register, login)
│   │   └── sessionController.js     # Manages session CRUD operations (create, read, update, publish)
│   ├── middleware/
│   │   └── auth.js                  # JWT authentication middleware
│   ├── models/
│   │   ├── Session.js               # Mongoose schema for sessions
│   │   └── User.js                  # Mongoose schema for users
│   ├── routes/
│   │   ├── auth.js                  # Routes for /api/auth (register, login)
│   │   └── session.js               # Routes for /api/sessions and /api/my-sessions
│   ├── .env                         # Environment variables (MONGO_URI, JWT_SECRET, PORT)
│   ├── package.json                 # Backend dependencies and scripts
│   └── server.js                    # Entry point for Express server
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthForm.jsx         # Reusable login/register form component
│   │   │   ├── Navbar.jsx           # Navigation bar with dynamic links
│   │   │   └── SessionCard.jsx      # Component to display session details
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Displays public sessions
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── MySessions.jsx       # Lists user’s sessions
│   │   │   ├── Register.jsx         # Registration page
│   │   │   └── SessionEdit.jsx      # Session creation/editing page
│   │   ├── utils/
│   │   │   └── index.js             # Utility functions (api, setAuthToken, showToast)
│   │   ├── App.jsx                  # Main app with routes
│   │   ├── index.css                # Global styles (Tailwind CSS)
│   │   └── main.jsx                 # Entry point for React
│   ├── .env                         # Frontend environment variables (VITE_API_URL)
│   ├── package.json                 # Frontend dependencies and scripts
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   └── vite.config.js               # Vite configuration
├── README.md                        # Project documentation
└── .gitignore                       # Git ignore file
``

## Prerequisites

Node.js: Version 16 or higher

MongoDB Atlas: Account and cluster for cloud database storage

Git: For cloning the repository

NPM: For installing dependencies

Internet Connection: Required for MongoDB Atlas connectivity

Browser: Modern browser (e.g., Chrome, Firefox) for testing

## Setup Instructions

**Backend Setup**

Clone the Repository:
```
git clone https://github.com/ansarialiakbar/Wellness-Plateform.git

cd backend
```

**Install Dependencies**:
```
npm install
```

Installs required packages: express, mongoose, jsonwebtoken, cors, dotenv, nodemon.



**Configure Environment Variables**:


Create a backend/.env file:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.wnf0h.mongodb.
net/wellness_platform?retryWrites=true&w=majority

JWT_SECRET=<your-secure-secret>

PORT=5000
```

Replace <username> and <password> with your MongoDB Atlas credentials.

Set <your-secure-secret> to a strong, unique string (e.g., 32+ characters).



**Start the Backend**:

```
npm run start
```

Runs with nodemon for auto-restart on changes.

Server runs on http://localhost:5000.

Expected output:

Server running on port 5000

Connected to MongoDB

**Frontend Setup**

Navigate to Frontend Directory:
```
cd frontend
```

Install Dependencies:
```
npm install
```

Installs required packages: react, react-router-dom, axios, react-toastify, tailwindcss, lodash.



Configure Environment Variables:

Create a frontend/.env file:
```
VITE_API_URL=http://localhost:5000
```

Points to the backend API base URL.

**Start the Frontend**:
```
npm run dev
```

Runs with Vite on http://localhost:5173.

Open http://localhost:5173 in a browser to access the app.


Expected: Connects to the wellness_platform database.

## Frontend Routes


Path      Component       Description           Authentication Required


/        Dashboard       Displays all published sessions.      No

/login    Login          User login form.                      No

/register   Register   User registration form.                No

/my-sessions MySessions   Users sessions lists              Yes

/session/:id? SessionEdit   Create or edit a session.       Yes



   Notes:

   /session (no :id) creates a new session.

   /session/:id edits an existing session.

   Authentication is enforced via JWT token in localStorage.

## Backend API Documentation

All endpoints are prefixed with /api.

Method         Endpoint                     Authentication 

POST          /auth/rgister                    None           

POST          /auth/login                      None

GET          /sessions                         None

GET           /my-sessions                     JWT

GET         /my-sessions/:id                   JWT

POST       /my-sessions/save-draft             JWT

POST       /my-sessions/publish                JWt

## Authentication

**.** JWT Token: Required for /my-sessions/* endpoints.

**.** Header: Authorization: Bearer <token>

**.** Obtaining Token: Via /auth/register or /auth/login.

**.** Storage: Token is stored in localStorage by the frontend (setAuthToken in utils.js).

## Error Handling 

Status Code        Description

400                Invalid request data

401                Missing or invalid token

404                Session not found for user

500                Server or database error

## Deployment 

**LiveURLLink**: https://wellness-p-netlify-app.netlify.app
