/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useMemo, useState } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('evently-user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem('evently-user', JSON.stringify(user))
    else localStorage.removeItem('evently-user')
  }, [user])

  const login = ({ email, name }) => {
    const admin = email.toLowerCase().includes('admin')
    const nextUser = {
      id: admin ? 'usr-admin' : 'usr-customer',
      name: name || (admin ? 'Evently Admin' : email.split('@')[0]),
      email,
      role: admin ? 'admin' : 'customer',
    }
    setUser(nextUser)
    return nextUser
  }

  const register = ({ name, email }) => {
    const nextUser = {
      id: 'usr-customer',
      name,
      email,
      role: 'customer',
    }
    setUser(nextUser)
    return nextUser
  }

  const logout = () => setUser(null)

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
