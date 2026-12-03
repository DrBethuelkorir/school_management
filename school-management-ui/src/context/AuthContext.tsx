import { createContext, useContext, useState, type ReactNode } from 'react'
import type { AuthUser, Role } from '../types'

interface AuthContextValue {
  user: AuthUser | null
  login: (email: string, role: Role) => void   // TODO: replace with real API call
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const KEY = 'sms_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem(KEY)
    return saved ? (JSON.parse(saved) as AuthUser) : null
  })

  const login = (email: string, role: Role) => {
    const u: AuthUser = { name: email.split('@')[0], email, role }
    localStorage.setItem(KEY, JSON.stringify(u))
    setUser(u)
  }

  const logout = () => {
    localStorage.removeItem(KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}