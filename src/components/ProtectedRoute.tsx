'use client'

import { useAuth, type UserRole } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRoles?: UserRole[]
}

export function ProtectedRoute({ children, requiredRoles }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return

    // Not logged in
    if (!user) {
      router.push('/login')
      return
    }

    // Has role restriction and user doesn't have required role
    if (requiredRoles && requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
      router.push('/dashboard')
      return
    }
  }, [user, isLoading, requiredRoles, router])

  if (isLoading) {
    return (
      <div style={{ width: '100%', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F1B2D', color: '#fff', fontFamily: "'DM Sans', sans-serif" }}>
        <div>Загрузка...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  if (requiredRoles && requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
