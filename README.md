# Collabspace — Full-Stack Task Management Application

A production-grade MERN stack task manager with role-based access control, Cloudinary image uploads, Excel report exports, skeleton loading, and rate limiting.

---

## Tech Stack

**Frontend:** React.js, Tailwind CSS, Axios, React Router v7, Recharts
**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, Cloudinary, ExcelJS, Multer

---

## Architecture

```
Client (React + Vite)
        |
        | HTTP (JWT in Authorization header)
        v
Express Server (/api/v1/*)
        |
   ┌────┴────┐
   │         │
Rate     Auth Middleware
Limiter  (JWT verify + role check)
   │         │
   └────┬────┘
        |
   Controllers
  (auth / tasks / users / reports / images)
        |
   MongoDB (Mongoose)        Cloudinary
   Users, Tasks              Profile images
```

---

## Features

- JWT authentication with 7-day expiry, auto-redirect on expiry
- Role-based access: Admin (full control) / Member (assigned tasks only)
- Real PrivateRoute — redirects wrong roles to their correct dashboard
- Cloudinary face-detect crop for profile images (`g_face` transform)
- Click profile image to view full-size in modal
- Skeleton loading on Dashboard, task lists, and admin pages
- Excel report export for tasks and users (ExcelJS)
- Rate limiting: auth routes (10/15min), uploads (20/hr), global API (200/15min)
- Centralized error handler with timestamps

---

## Project Structure

```
Collabspace/
├── backend/
│   ├── config/          # DB + Cloudinary setup
│   ├── controllers/     # Business logic per resource
│   ├── middlewares/     # auth, rate limiting, upload
│   ├── models/          # User, Task schemas
│   ├── routes/          # Versioned under /api/v1/
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── skeleton/    # Skeleton loader components
│       │   ├── layout/      # Navbar, SideMenu, DashboardLayout
│       │   ├── charts/      # Pie + Bar charts (Recharts)
│       │   └── inputs/      # Reusable form inputs
│       ├── context/         # UserContext + UserProvider
│       ├── hooks/           # useUserAuth
│       ├── pages/
│       │   ├── admin/       # Dashboard, ManageTasks, CreateTask, ManageUsers
│       │   ├── user/        # UserDashboard, MyTasks, ViewTaskDetails
│       │   └── auth/        # Login, SignUp
│       ├── routes/          # PrivateRoute with real role guard
│       └── utils/           # axiosInstance, apiPaths, helpers
```

---

## Environment Variables

### Backend `.env`
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
ADMIN_INVITE_TOKEN=your_admin_invite_token
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000
```

---

## Running Locally

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

---

## API Reference

All routes versioned under `/api/v1/`

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /auth/register | Public (rate limited) | Register new user |
| POST | /auth/login | Public (rate limited) | Login |
| GET | /auth/profile | Protected | Get current user |
| PUT | /auth/profile | Protected | Update profile |
| POST | /auth/upload-image | Protected + rate limited | Upload profile photo |
| GET | /tasks | Protected | Get tasks (role-filtered) |
| POST | /tasks | Admin only | Create task |
| PUT | /tasks/:id | Protected | Update task |
| DELETE | /tasks/:id | Protected | Delete task |
| PUT | /tasks/:id/status | Protected | Update task status |
| PUT | /tasks/:id/todo | Protected | Update checklist |
| GET | /tasks/dashboard-data | Admin only | Admin dashboard stats |
| GET | /tasks/user-dashboard-data | Protected | User dashboard stats |
| GET | /reports/export/tasks | Admin only | Export tasks as Excel |
| GET | /reports/export/users | Admin only | Export users as Excel |
| GET | /users | Admin only | List all members |
| DELETE | /users/:id | Admin only | Delete user |

---

## Deployment

- **Backend:** Render (free tier) — set all env variables in Render dashboard
- **Frontend:** Netlify — set `VITE_API_URL` to your Render backend URL
- **Database:** MongoDB Atlas (free M0 cluster)
- **Images:** Cloudinary (free tier — 25GB storage)

Frontend already includes `public/_redirects` for Render SPA routing.
