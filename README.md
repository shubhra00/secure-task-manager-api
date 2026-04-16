# Secure Task Manager API 🚀

## Overview
Scalable REST API with JWT authentication, role-based access (user/admin), full CRUD for tasks, validation, Swagger docs, MongoDB. Basic React frontend for testing.

## Features
- ✅ User registration/login (bcrypt hash, JWT 7d expiry)
- ✅ Role-based access: Users manage own tasks, admins all tasks
- ✅ Task CRUD with populate, enums (status/priority), populate user
- ✅ Joi validation, global error handling
- ✅ Helmet, rate-limit, CORS
- ✅ API versioning `/api/v1`
- ✅ Swagger docs: http://localhost:5000/api-docs
- ✅ React frontend (Vite): Auth, Dashboard, CRUD UI w/ toast

## Tech Stack
- Backend: Node.js, Express 5, MongoDB (Mongoose), JWT, Joi, Swagger
- Frontend: React 18, React Router, Axios, react-hot-toast
- Dev: Nodemon, Vite, Concurrently

## Quick Start
1. Clone repo
2. Copy `.env.example` to `.env`, fill `MONGO_URI`, `JWT_SECRET`
3. Backend deps:
   ```
   npm install
   ```
4. Frontend deps:
   ```
   cd frontend && npm install
   ```
5. Run:
   ```
   npm run dev
   ```
   - Backend: http://localhost:5000
   - Frontend: http://localhost:5173 (proxies /api to backend)
   - Swagger: http://localhost:5000/api-docs

## API Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/register` | - | Register user |
| POST | `/api/v1/auth/login` | - | Login, get JWT |
| GET/POST | `/api/v1/tasks` | JWT | List/create tasks |
| GET | `/api/v1/tasks/:id` | JWT | Get task |
| PUT | `/api/v1/tasks/:id` | JWT | Update task |
| DELETE | `/api/v1/tasks/:id` | JWT | Delete task |

**RBAC**: User sees own tasks, admin sees all.

## Frontend Usage
- Register/Login (admin role for all tasks test)
- Dashboard: Switch list/create, CRUD, inline edit/delete

## Database Schema
**User**: name, email (unique/lower), pw (hash), role (user/admin), timestamps  
**Task**: title/desc/priority/status/dueDate/user(ref), timestamps

## Scalability & Deployment Notes
- **Modular**: Separate routes/models/middleware; easy microservices split (auth/tasks svc)
- **Cache**: Add Redis for tasks list (`redis.get('tasks:userId')`)
- **Load Balance**: PM2/Nginx multiple instances
- **DB**: Mongo replica set/sharding for scale
- **Deploy**: Docker:
  ```
  # Dockerfile.node
  FROM node:20-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm ci --only=production
  COPY . .
  CMD ["npm", "start"]
  ```
  Docker Compose w/ Mongo/Redis.
- **Monitoring**: Winston logs, Prometheus metrics
- **CDN**: Frontend static Vite build

## Testing
- Backend: `npm run dev:backend`, Swagger/Postman
- Full: `npm run dev`
- Create admin, test RBAC

## Project Structure
```
.
├── backend/     # API
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── server.js
├── frontend/    # React UI
├── .env.example
├── README.md
└── package.json
```

Ready for production with Docker/K8s. Questions? Check Swagger!

**Intern Assignment Complete ✅**

