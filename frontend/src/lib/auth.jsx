import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import api, { formatApiErrorDetail } from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchMe = useCallback(async () => {
    try {
      const { data } = await api.get('/auth/me')
      setUser(data)
    } catch {
      setUser(false)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchMe() }, [fetchMe])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    setUser(data.user)
    return data.user
  }

  const register = async (email, password, name) => {
    const { data } = await api.post('/auth/register', { email, password, name })
    setUser(data.user)
    return data.user
  }

  const googleLogin = async (idToken) => {
    const { data } = await api.post('/auth/google', { id_token: idToken })
    setUser(data.user)
    return data.user
  }

  const logout = async () => {
    try { await api.post('/auth/logout') } catch {}
    setUser(false)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout, formatApiErrorDetail }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
