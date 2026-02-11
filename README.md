# Student Dashboard (MERN Stack)

A full-stack student dashboard with course enrollment, quizzes, and progress tracking.

## Architecture

- **Frontend:** React (Vite) + React Router + Chart.js
- **Backend:** Node.js + Express
- **Database:** MongoDB

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Quick Start

### 1. Backend

```bash
cd student-dashboard-backend
npm install
# Optional: copy .env.example to .env and set MONGO_URI, JWT_SECRET
npm run dev
```

Server runs at `http://localhost:5000`.

### 2. Frontend

```bash
cd student-dashboard-frontend
npm install
npm run dev
```

App runs at `http://localhost:3000` with API proxy to the backend.

### 3. Database

Ensure MongoDB is running. Default connection: `mongodb://127.0.0.1:27017/student-dashboard`.

Create a user via **Register** in the app, then log in. Seed sample courses and quizzes:

```bash
cd student-dashboard-backend
npm run seed
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | /api/auth/register | Register |
| POST   | /api/auth/login    | Login |
| GET    | /api/courses       | List courses |
| GET    | /api/courses/:id   | Get course |
| POST   | /api/enroll        | Enroll (body: `{ courseId }`) |
| GET    | /api/enroll/:studentId | My enrollments |
| GET    | /api/quiz/:courseId    | Get quiz for course |
| POST   | /api/quiz/submit      | Submit quiz (body: `quizId, courseId, answers[]`) |
| GET    | /api/progress/:studentId | Get progress |
| POST   | /api/progress          | Update progress (body: `courseId, completedLessons?, totalLessons?`) |

Protected routes require header: `Authorization: Bearer <token>`.

## Progress Levels

- **≥ 80%** → Excellent  
- **≥ 60%** → Good  
- **≥ 40%** → Average  
- **< 40%** → Needs Improvement  

## Project Structure

- `student-dashboard-backend/` – Express API, models, controllers, routes
- `student-dashboard-frontend/` – React app, pages, services, charts
