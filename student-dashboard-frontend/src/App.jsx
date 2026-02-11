import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CourseList from './pages/CourseList.jsx';
import CourseDetails from './pages/CourseDetails.jsx';
import EnrollCourse from './pages/EnrollCourse.jsx';
import MyCourses from './pages/MyCourses.jsx';
import Quiz from './pages/Quiz.jsx';
import Results from './pages/Results.jsx';
import Profile from './pages/Profile.jsx';

function Layout({ children }) {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, minHeight: 'calc(100vh - 56px)' }}>{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout><Dashboard /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses"
        element={
          <ProtectedRoute>
            <Layout><CourseList /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/:id"
        element={
          <ProtectedRoute>
            <Layout><CourseDetails /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/enroll"
        element={
          <ProtectedRoute>
            <Layout><EnrollCourse /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-courses"
        element={
          <ProtectedRoute>
            <Layout><MyCourses /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/:courseId/quiz"
        element={
          <ProtectedRoute>
            <Layout><Quiz /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/:courseId/results"
        element={
          <ProtectedRoute>
            <Layout><Results /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Layout><Profile /></Layout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
