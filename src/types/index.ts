// Appointment
export type AppointmentStatus = 'confirmed' | 'inprogress' | 'waiting' | 'cancelled'

export interface Appointment {
  id: string
  time: string
  patientName: string
  procedure: string
  doctor: string
  status: AppointmentStatus
}

// Doctor
export interface Doctor {
  id: string
  name: string
  initials: string
  specialty: string
  color: string
  load: number
  appointments: number
  revenue: string
  rating?: number
  visits?: number
}

// Patient
export interface Patient {
  id: string
  name: string
  initials: string
  dob: string
  age: number
  phone: string
  email: string
  doctor: string
  nextVisit?: string
  status: 'active' | 'inactive' | 'new'
  totalPaid: string
  visitsCount: number
  avgBill: string
  allergies: string[]
}

// Visit
export interface Visit {
  date: string
  procedure: string
  doctor: string
  amount: string
  status: string
}

// Procedure (MedCard)
export interface Procedure {
  code: string
  name: string
  tooth: string
  qty: number
  price: string
  done: boolean
}

// Inventory item
export interface InventoryItem {
  name: string
  category: string
  stock: number
  min: number
  unit: string
  used: number
  price: string
  status: 'ok' | 'low' | 'critical'
}

// Transaction
export interface Transaction {
  date: string
  patient: string
  service: string
  doctor: string
  amount: string
  type: 'income' | 'expense'
}
