import { Link, useNavigate } from 'react-router-dom'
import { getToken, getRoles, clearAuth } from '../services/auth.js'

export default function Navbar() {
  const token = getToken()
  const roles = getRoles()
  const navigate = useNavigate()

  const onLogout = () => {
    clearAuth()
    navigate('/')
  }

  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      {!token && <Link to="/login">Login</Link>}
      {!token && <Link to="/register">Register</Link>}
      {token && <Link to="/user">User Dashboard</Link>}
      {token && roles.includes('ADMIN') && <Link to="/admin">Admin Dashboard</Link>}
      {token && <button onClick={onLogout} style={{marginLeft:'auto'}}>Logout</button>}
    </nav>
  )
}


