import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { AuthAPI } from '../services/api.js'
import { saveAuth } from '../services/auth.js'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const { data } = await AuthAPI.login(username, password)
      saveAuth(data.token, data.roles, data.userId, data.username)
      const from = location.state?.from?.pathname || '/'
      navigate(from)
    } catch (err) {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="card auth-card">
      <h2>Welcome back</h2>
      <p className="muted">Sign in to manage your bookings</p>
      <form onSubmit={handleSubmit} className="form">
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <button type="submit" className="btn-primary">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p className="muted">New here? <a href="/register">Create an account</a></p>
    </div>
  )
}


