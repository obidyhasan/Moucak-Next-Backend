# Moucak Backend

The **Moucak Backend** is built using **Node.js and Express.js**,
providing secure APIs for authentication, user management, and
role-based access. It uses **JWT with cookies** for session handling and
**MongoDB** as the database.

## 🚀 Project Overview

This backend is the core of the Moucak platform. It handles: - User
authentication (login, logout, register) - Secure cookie management
(`httpOnly`, `secure`, `sameSite=none`) - Role-based access
(Admin/User) - MongoDB database integration - Scalable REST API
endpoints

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, Cookies
- **Other:** CORS, dotenv, bcrypt, cookie-parser

## ✨ Features

- User registration and login with encrypted passwords (bcrypt)
- Authentication using JWT stored in cookies
- Secure cookies with `httpOnly`, `secure`, and `sameSite=none`
- Logout functionality with cookie clearing
- Role-based access control (Admin/User)
- RESTful API design

## 📦 Dependencies

Main dependencies include: - express - cors - mongoose - jsonwebtoken -
bcrypt - dotenv - cookie-parser

## ⚙️ Installation & Setup

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/moucak-backend.git
    cd moucak-backend
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Create a `.env` file in the root directory and configure it:

    ```env
    PORT=5000
    MONGO_URI=your_mongodb_uri
    JWT_SECRET=your_secret_key
    CLIENT_URL=http://localhost:3000
    COOKIE_DOMAIN=.moucak.com
    ```

4.  Run the server in development mode:

    ```bash
    npm run dev
    ```

5.  The API will run at: <http://localhost:5000>

## 🔗 API Endpoints

### Auth Routes

- `POST /api/auth/register` → Register a new user\
- `POST /api/auth/login` → Login and set JWT in cookie\
- `POST /api/auth/logout` → Logout and clear cookies\
- `GET /api/auth/me` → Get logged-in user details

### User Routes

- `GET /api/users` → Get all users (Admin only)\
- `GET /api/users/:id` → Get single user details
