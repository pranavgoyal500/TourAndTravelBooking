export function saveAuth(token, roles, userId, username) {
  localStorage.setItem('token', token)
  localStorage.setItem('roles', JSON.stringify(roles || []))
  localStorage.setItem('userId', String(userId || ''))
  localStorage.setItem('username', username || '')
}

export function clearAuth() {
  localStorage.removeItem('token')
  localStorage.removeItem('roles')
  localStorage.removeItem('userId')
  localStorage.removeItem('username')
}

export function getToken() {
  return localStorage.getItem('token')
}

export function getRoles() {
  try {
    return JSON.parse(localStorage.getItem('roles') || '[]')
  } catch {
    return []
  }
}

export function getUserId() {
  return localStorage.getItem('userId')
}


