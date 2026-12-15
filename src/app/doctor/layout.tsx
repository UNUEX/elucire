import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DoctorSidebar } from '@/components/layout/DoctorSidebar'
import { D } from '@/lib/doctor-tokens'

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute requiredRoles={['doctor']}>
      <div style={{ display: 'flex', width: '100vw', height: '100vh', fontFamily: "'DM Sans', sans-serif", background: D.gray50, overflow: 'hidden' }}>
        <DoctorSidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {children}
        </div>
      </div>
    </ProtectedRoute>
  )
}
