import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthAPI } from '../services/api.js'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    try {
      await AuthAPI.register(username, email, password)
      setSuccess('Registered successfully. Please login.')
      setTimeout(()=>navigate('/login'), 800)
    } catch (err) {
      setError('Registration failed')
    }
  }

  return (
    <div className="card auth-card">
      <h2>Create your account</h2>
      <p className="muted">Book faster and manage everything in one place</p>
      <form onSubmit={handleSubmit} className="form">
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <button type="submit" className="btn-primary">Register</button>
      </form>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <p className="muted">Already have an account? <a href="/login">Login</a></p>
    </div>
  )
}


