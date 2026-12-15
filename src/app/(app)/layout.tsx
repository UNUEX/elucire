import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Sidebar } from '@/components/layout/Sidebar'
import { T } from '@/lib/tokens'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute requiredRoles={['admin']}>
      <div style={{
        display: 'flex', width: '100vw', height: '100vh',
        fontFamily: "'DM Sans', sans-serif",
        background: T.gray50,
        overflow: 'hidden',
      }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {children}
        </div>
      </div>
    </ProtectedRoute>
  )
}
