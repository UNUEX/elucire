import { create } from 'zustand'

type Role = 'admin' | 'doctor' | 'director'

interface AppState {
  role: Role
  setRole: (role: Role) => void
  userName: string
  clinicName: string
}

export const useAppStore = create<AppState>((set) => ({
  role: 'admin',
  setRole: (role) => set({ role }),
  userName: 'Администратор',
  clinicName: 'Клиника Смайл',
}))
