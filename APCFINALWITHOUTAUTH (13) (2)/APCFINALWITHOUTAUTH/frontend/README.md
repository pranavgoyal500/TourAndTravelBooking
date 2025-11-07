# Tour & Travel Frontend (React)

## Setup
- cd frontend
- npm install
- npm run dev (open http://localhost:5173)

## Backend Proxy
- Proxies /auth, /users, /admin → http://localhost:8080 (see vite.config.js)

## Auth
- Login stores token, roles, userId in localStorage
- Axios adds Authorization: Bearer <token>
- Guards: /user (USER/ADMIN), /admin (ADMIN)

## Pages
- Home, Login, Register, UserDashboard, AdminDashboard

## Environment
- Change backend URL via Vite proxy or baseURL in src/services/api.js
