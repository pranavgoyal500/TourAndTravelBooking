import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getToken, getRoles, saveAuth, clearAuth } from '../services/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getToken())
  const [roles, setRoles] = useState(getRoles())
  const value = useMemo(()=>({ token, roles, setSession: (t, r, id, un) => { saveAuth(t, r, id, un); setToken(t); setRoles(r||[]) }, logout: ()=>{ clearAuth(); setToken(null); setRoles([]) } }), [token, roles])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(){
  return useContext(AuthContext)
}


