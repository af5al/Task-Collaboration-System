# Task Collaboration System

A production-ready full-stack task collaboration system with Role-Based Access Control (RBAC).

## Architecture
- **Backend**: Node.js, Express, MongoDB
  - Clean Architecture: MVC + Service + Repository Pattern
  - Centralized error handling and validations (Zod)
  - Winston + Morgan for robust logging
- **Frontend**: React (Vite), Redux Toolkit, Axios
  - Secure routes and global state management
- **DevOps**: Docker and docker-compose orchestration

## Folder Structure
```
root/
├── backend/            # Express REST API
│   ├── src/
│   │   ├── config/     # Environment, Logger config
│   │   ├── controllers/# Route handlers
│   │   ├── middlewares/# Auth, RBAC, Error middlewares
│   │   ├── modules/    # Domain modules (auth, user, project, task)
│   │   │   ├── project/
│   │   │   ├── task/
│   │   │   └── user/
│   │   ├── routes/     # API indexing
│   │   ├── services/   # Business logic
│   │   ├── utils/      # Helpers (ApiError, ApiResponse)
│   │   └── validations/# Zod schema validations
├── frontend/           # React + Vite Application
│   ├── src/
│   │   ├── api/        # Axios configuration
│   │   ├── components/ # Reusable UI & Layouts
│   │   ├── pages/      # Route pages
│   │   └── store/      # Redux setup
└── docker-compose.yml  # Orchestration
```

## Setup Instructions

### Docker Setup
Simply run the following command in the root directory:
```bash
docker-compose up --build
```
This will spin up:
- Frontend on http://localhost:5173
- Backend on http://localhost:5000
- MongoDB on mongodb://localhost:27017

### Manual Setup
1. Backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Ensure MongoDB is running or adjust MONGO_URI in .env
   npm run dev
   ```

2. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API Endpoints

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`

### Projects (Requires Auth)
- `POST /api/v1/projects` (ADMIN, MANAGER)
- `GET /api/v1/projects` (All)
- `GET /api/v1/projects/:id` (All)
- `PATCH /api/v1/projects/:id` (ADMIN, MANAGER)
- `DELETE /api/v1/projects/:id` (ADMIN, MANAGER)

### Tasks (Requires Auth)
- `POST /api/v1/tasks` (ADMIN, MANAGER)
- `GET /api/v1/tasks` (All - USER gets assigned tasks only depending on queries)
- `GET /api/v1/tasks/:id` (All)
- `PATCH /api/v1/tasks/:id` (All - USER can update status of own tasks)
- `DELETE /api/v1/tasks/:id` (ADMIN, MANAGER)

## Design Decisions
- **Repository Pattern**: Extracted DB operations from services to repository layer for separation of concern.
- **Service Layer**: Kept business logic isolated from controllers for pure testability.
- **Token Management**: Refresh token stored in the database array to allow revocation; Access token kept short-lived.
- **Redux Toolkit**: Centralized standard UI state to prevent prop-drilling in React.
