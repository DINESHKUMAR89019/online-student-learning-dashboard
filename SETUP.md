# How to Run the Student Dashboard

## Prerequisites

1. **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - **Local MongoDB**: [Download](https://www.mongodb.com/try/download/community)
   - **MongoDB Atlas** (Cloud): [Sign up](https://www.mongodb.com/cloud/atlas)

## Step-by-Step Setup

### 1. Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows: Start MongoDB service
# Or run: mongod

# Mac/Linux:
sudo systemctl start mongod
# Or: mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string (e.g., `mongodb+srv://user:pass@cluster.mongodb.net/student-dashboard`)

### 2. Setup Backend

Open a terminal in the project root:

```bash
# Navigate to backend folder
cd student-dashboard-backend

# Install dependencies
npm install

# (Optional) Create .env file
# Copy .env.example to .env and edit if needed:
# PORT=5000
# MONGO_URI=mongodb://127.0.0.1:27017/student-dashboard
# JWT_SECRET=your-secret-key

# Start the backend server
npm run dev

# You should see: "Server running on port 5000"
# And: "MongoDB Connected: ..."
```

**Backend runs at:** http://localhost:5000

### 3. (Optional) Seed Sample Data

In a new terminal (while backend is running):

```bash
cd student-dashboard-backend
npm run seed
```

This creates 3 sample courses with quizzes.

### 4. Setup Frontend

Open a **new terminal** (keep backend running):

```bash
# Navigate to frontend folder
cd student-dashboard-frontend

# Install dependencies
npm install

# Start the frontend dev server
npm run dev

# You should see: "Local: http://localhost:3000"
```

**Frontend runs at:** http://localhost:3000

### 5. Use the Application

1. Open browser: http://localhost:3000
2. Click **Register** to create an account
3. Login with your credentials
4. Browse courses → Enroll → Take quizzes → View progress!

## Troubleshooting

### MongoDB Connection Error
- **Local**: Make sure MongoDB is running (`mongod` or service started)
- **Atlas**: Check your connection string in `.env` file
- **Windows**: MongoDB might be running as a service - check Services

### Port Already in Use
- Backend (5000): Change `PORT` in `.env` or `server.js`
- Frontend (3000): Vite will auto-use next available port

### CORS Errors
- Make sure backend is running before frontend
- Check that backend CORS is enabled (already configured)

### Module Not Found Errors
- Run `npm install` in both backend and frontend folders
- Make sure you're using Node.js 18+

## Quick Commands Reference

```bash
# Terminal 1 - Backend
cd student-dashboard-backend
npm install
npm run dev

# Terminal 2 - Frontend (after backend is running)
cd student-dashboard-frontend
npm install
npm run dev

# Terminal 3 - Seed data (optional, one-time)
cd student-dashboard-backend
npm run seed
```

## Project Structure

```
New folder/
├── student-dashboard-backend/    # Node.js + Express API
│   ├── npm install               # Install backend deps
│   └── npm run dev               # Start backend (port 5000)
│
└── student-dashboard-frontend/  # React App
    ├── npm install               # Install frontend deps
    └── npm run dev               # Start frontend (port 3000)
```

## Testing the API

You can test the backend API directly:

```bash
# Health check
curl http://localhost:5000/api/health

# Register (example)
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456"}'
```

## Next Steps

1. ✅ Backend running on port 5000
2. ✅ Frontend running on port 3000
3. ✅ MongoDB connected
4. ✅ (Optional) Sample data seeded
5. 🎉 Open http://localhost:3000 and start using the app!
