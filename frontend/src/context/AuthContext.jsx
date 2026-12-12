
/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'

export const AuthContext = createContext(null)

const API_URL = import.meta.env.VITE_API_BASE_URL

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
})

function normalizeUser(user) {
  if (!user) return null

  return {
    ...user,
    role: user.role?.toLowerCase(),
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore the logged-in user when the application starts.
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await api.get('auth/me')
        setUser(normalizeUser(response.data.user))
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  const login = async (credentials) => {
    const response = await api.post('auth/login', credentials)

    const nextUser = normalizeUser(response.data.user)
    setUser(nextUser)

    return nextUser
  }

  const register = async (userData) => {
    const response = await api.post('auth/register', userData)

    const nextUser = normalizeUser(response.data.user)
    setUser(nextUser)

    return nextUser
  }

  const logout = async () => {
    try {
      await api.post('auth/logout')
    } finally {
      setUser(null)
    }
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      login,
      register,
      logout,
    }),
    [user, loading],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
