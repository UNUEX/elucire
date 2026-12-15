'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

export type UserRole = 'admin' | 'doctor' | 'director'

interface User {
  id: string
  email: string
  name: string
  role: UserRole
  clinic: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users database
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'admin@clinic.ru': {
    password: 'demo',
    user: {
      id: 'admin-1',
      email: 'admin@clinic.ru',
      name: 'Администратор Клиники',
      role: 'admin',
      clinic: 'Клиника Смайл',
    },
  },
  'doctor@clinic.ru': {
    password: 'demo',
    user: {
      id: 'doctor-1',
      email: 'doctor@clinic.ru',
      name: 'Климова Елена',
      role: 'doctor',
      clinic: 'Клиника Смайл',
    },
  },
  'director@clinic.ru': {
    password: 'demo',
    user: {
      id: 'director-1',
      email: 'director@clinic.ru',
      name: 'Директор',
      role: 'director',
      clinic: 'Клиника Смайл',
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('elucire_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('elucire_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: UserRole) => {
    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 300))

    const mockUser = MOCK_USERS[email]
    if (!mockUser || mockUser.password !== password) {
      throw new Error('Неверный email или пароль')
    }

    // Validate role matches
    if (mockUser.user.role !== role) {
      throw new Error('Выбрана неверная роль')
    }

    const userData = mockUser.user
    setUser(userData)
    localStorage.setItem('elucire_user', JSON.stringify(userData))

    // Redirect based on role
    switch (role) {
      case 'doctor':
        router.push('/doctor/home')
        break
      case 'director':
        router.push('/analytics')
        break
      case 'admin':
      default:
        router.push('/dashboard')
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('elucire_user')
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth должен использоваться внутри AuthProvider')
  }
  return context
}
