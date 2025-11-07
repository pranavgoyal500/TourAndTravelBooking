import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import UserDashboard from './pages/UserDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Bookings from './pages/Bookings.jsx'
import { getToken, getRoles } from './services/auth.js'
import Navbar from './components/Navbar.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

function RequireAuth({ roles, children }) {
  const token = getToken()
  const userRoles = getRoles()
  const location = useLocation()
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />
  if (roles && roles.length && !roles.some(r => userRoles.includes(r))) {
    return <Navigate to="/" replace />
  }
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <div className="container">
        <Navbar />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user" element={
          <RequireAuth roles={["USER","ADMIN"]}>
            <UserDashboard />
          </RequireAuth>
        } />
        <Route path="/bookings" element={
          <RequireAuth roles={["USER","ADMIN"]}>
            <Bookings />
          </RequireAuth>
        } />
        <Route path="/admin" element={
          <RequireAuth roles={["ADMIN"]}>
            <AdminDashboard />
          </RequireAuth>
        } />
        </Routes>
      </div>
    </AuthProvider>
  )
}


