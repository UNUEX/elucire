import type { Appointment, Doctor, Patient, Visit, Procedure, InventoryItem, Transaction } from '@/types'
import { T } from '@/lib/tokens'

// ─── Dashboard ────────────────────────────────────────────────
export const APPOINTMENTS_TODAY: Appointment[] = [
  { id: '1', time: '09:00', patientName: 'Андреев Сергей',   procedure: 'Чистка, отбеливание',      doctor: 'Климова Е.',  status: 'confirmed'  },
  { id: '2', time: '09:40', patientName: 'Белова Мария',     procedure: 'Лечение кариеса (16)',      doctor: 'Смирнов В.', status: 'confirmed'  },
  { id: '3', time: '10:30', patientName: 'Голубев Игорь',    procedure: 'Удаление зуба мудрости',   doctor: 'Климова Е.',  status: 'inprogress' },
  { id: '4', time: '11:15', patientName: 'Дмитрова Анна',    procedure: 'Первичный осмотр',          doctor: 'Петров А.',   status: 'waiting'    },
  { id: '5', time: '12:00', patientName: 'Ефимов Павел',     procedure: 'Протезирование',            doctor: 'Смирнов В.', status: 'confirmed'  },
  { id: '6', time: '13:30', patientName: 'Жукова Светлана',  procedure: 'Имплантация (24)',           doctor: 'Климова Е.',  status: 'confirmed'  },
]

export const DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Климова Елена',  initials: 'КЕ', specialty: 'Терапевт', color: T.blue,   load: 87, appointments: 6, revenue: '48 200 ₽', rating: 4.9, visits: 124 },
  { id: 'd2', name: 'Смирнов Виктор', initials: 'СВ', specialty: 'Хирург',   color: T.purple, load: 72, appointments: 5, revenue: '36 500 ₽', rating: 4.7, visits: 98  },
  { id: 'd3', name: 'Петров Алексей', initials: 'ПА', specialty: 'Ортопед',  color: T.green,  load: 54, appointments: 4, revenue: '24 800 ₽', rating: 4.8, visits: 76  },
]

export const ATTENTION_ITEMS = [
  { text: 'Осталось 3 упаковки анестетика',         badge: 'Склад',       color: T.amber  },
  { text: '2 пациента без подтверждения',            badge: 'Запись',      color: T.red    },
  { text: 'Снимок не привязан к карте (Ефимов)',    badge: 'Диагностика', color: T.purple },
]

export const REVENUE_WEEK = [68, 72, 54, 88, 92, 78, 100]

// ─── Schedule ─────────────────────────────────────────────────
export const SCHEDULE_APPOINTMENTS = [
  { doc: 0, start: 9,    dur: 1,    name: 'Андреев С.',  proc: 'Чистка'        },
  { doc: 0, start: 10.5, dur: 1.5,  name: 'Голубев И.',  proc: 'Удаление'      },
  { doc: 0, start: 13,   dur: 1,    name: 'Жукова С.',   proc: 'Имплантация'   },
  { doc: 0, start: 14,   dur: 0.75, name: 'Иванова К.',  proc: 'Осмотр'        },
  { doc: 1, start: 9.5,  dur: 1,    name: 'Белова М.',   proc: 'Кариес'        },
  { doc: 1, start: 11,   dur: 2,    name: 'Дмитрова А.', proc: 'Протезирование'},
  { doc: 1, start: 14.5, dur: 1,    name: 'Козлов Р.',   proc: 'Снимок'        },
  { doc: 2, start: 9,    dur: 0.75, name: 'Ефимов П.',   proc: 'Протез'        },
  { doc: 2, start: 10.5, dur: 1,    name: 'Лебедева Н.', proc: 'Консультация'  },
  { doc: 2, start: 12,   dur: 1.5,  name: 'Марков Д.',   proc: 'Коронка'       },
  { doc: 2, start: 14,   dur: 2,    name: 'Носова Е.',   proc: 'Имплантация'   },
]

// ─── Patient Profile ──────────────────────────────────────────
export const PATIENT_ANDREEV: Patient = {
  id: '00241',
  name: 'Андреев Сергей Николаевич',
  initials: 'АС',
  dob: '14 марта 1985',
  age: 40,
  phone: '+7 916 422 31 09',
  email: 'andreev@gmail.com',
  doctor: 'Климова Елена',
  nextVisit: '9 мая 2025, 11:00',
  status: 'active',
  totalPaid: '22 500 ₽',
  visitsCount: 4,
  avgBill: '5 625 ₽',
  allergies: ['Лидокаин', 'Пенициллин'],
}

export const PATIENT_VISITS: Visit[] = [
  { date: '28 апр 2025', procedure: 'Чистка + отбеливание',      doctor: 'Климова Е.',  amount: '8 400 ₽', status: 'Завершён' },
  { date: '14 мар 2025', procedure: 'Лечение кариеса (36)',       doctor: 'Смирнов В.', amount: '6 200 ₽', status: 'Завершён' },
  { date: '02 фев 2025', procedure: 'Первичный осмотр, снимок',   doctor: 'Климова Е.',  amount: '2 800 ₽', status: 'Завершён' },
  { date: '17 ноя 2024', procedure: 'Удаление зуба (38)',          doctor: 'Петров А.',   amount: '5 100 ₽', status: 'Завершён' },
]

export const TEETH_UPPER = [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28]
export const TEETH_LOWER = [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38]
export const TEETH_TREATED = [36, 38]
export const TEETH_PLANNED  = [16, 26]
export const TEETH_MISSING  = [17]

// ─── MedCard ──────────────────────────────────────────────────
export const PROCEDURES: Procedure[] = [
  { code: 'A16.07.030',   name: 'Анестезия инфильтрационная',        tooth: '36', qty: 1, price: '400 ₽',   done: true  },
  { code: 'A16.07.002',   name: 'Препарирование кариозной полости',  tooth: '36', qty: 1, price: '1 200 ₽', done: true  },
  { code: 'A16.07.005',   name: 'Наложение пломбы (световая)',        tooth: '36', qty: 1, price: '3 800 ₽', done: false },
  { code: 'B01.066.001',  name: 'Рентгеновский снимок',               tooth: '36', qty: 1, price: '600 ₽',   done: false },
]

export const MATERIALS_USED = [
  { name: 'Ультракаин DS',  qty: '1.8 мл'   },
  { name: 'Filtek Z350 (A2)', qty: '0.5 г'  },
  { name: 'Адгезив G-Bond', qty: '1 доза'   },
]

// ─── Finance ──────────────────────────────────────────────────
export const FINANCE_MONTHS  = ['Ноя','Дек','Янв','Фев','Мар','Апр']
export const FINANCE_REVENUE = [410, 520, 380, 490, 610, 740]
export const FINANCE_EXPENSES= [280, 310, 260, 300, 350, 410]

export const SERVICES_BREAKDOWN = [
  { name: 'Лечение кариеса', revenue: '186 400 ₽', share: 25, color: T.blue   },
  { name: 'Протезирование',  revenue: '148 200 ₽', share: 20, color: T.purple },
  { name: 'Имплантация',     revenue: '222 600 ₽', share: 30, color: T.green  },
  { name: 'Чистка и гигиена',revenue: '74 000 ₽',  share: 10, color: T.amber  },
  { name: 'Другое',          revenue: '111 200 ₽', share: 15, color: T.gray300},
]

export const TRANSACTIONS: Transaction[] = [
  { date: '02 мая', patient: 'Андреев С.',  service: 'Чистка + отбеливание', doctor: 'Климова Е.',  amount: '8 400 ₽',  type: 'income'  },
  { date: '02 мая', patient: 'Голубев И.',  service: 'Лечение кариеса',      doctor: 'Климова Е.',  amount: '6 000 ₽',  type: 'income'  },
  { date: '02 мая', patient: 'Белова М.',   service: 'Первичный осмотр',     doctor: 'Смирнов В.', amount: '2 800 ₽',  type: 'income'  },
  { date: '01 мая', patient: 'Жукова С.',   service: 'Имплантация',           doctor: 'Климова Е.',  amount: '42 000 ₽', type: 'income'  },
  { date: '01 мая', patient: '—',           service: 'Закупка материалов',    doctor: 'Склад',       amount: '18 600 ₽', type: 'expense' },
]

// ─── Analytics ────────────────────────────────────────────────
export const ANALYTICS_WEEKS  = ['1 апр','8 апр','15 апр','22 апр','29 апр','6 мая']
export const ANALYTICS_VISITS  = [42, 38, 51, 47, 56, 48]
export const ANALYTICS_NEW_PTS = [8, 6, 12, 9, 14, 10]

export const FORECASTS = [
  { label: 'Май, прогноз выручки',    value: '810 000 ₽', confidence: 92, color: T.green  },
  { label: 'Новых пациентов в мае',   value: '47 чел.',   confidence: 85, color: T.blue   },
  { label: 'Загрузка врачей',         value: '78%',       confidence: 90, color: T.purple },
]

// ─── Inventory ────────────────────────────────────────────────
export const INVENTORY_ITEMS: InventoryItem[] = [
  { name: 'Ультракаин DS 1.7мл',  category: 'Анестетики',     stock: 12,  min: 20,  unit: 'уп.', used: 48,  price: '1 240 ₽', status: 'low'      },
  { name: 'Септанест 4% 1.7мл',   category: 'Анестетики',     stock: 34,  min: 15,  unit: 'уп.', used: 32,  price: '980 ₽',   status: 'ok'       },
  { name: 'Filtek Z350 XT A2',    category: 'Пломбировочные', stock: 8,   min: 5,   unit: 'шт.', used: 22,  price: '3 400 ₽', status: 'ok'       },
  { name: 'Filtek Z350 XT A3',    category: 'Пломбировочные', stock: 2,   min: 5,   unit: 'шт.', used: 18,  price: '3 400 ₽', status: 'critical' },
  { name: 'G-Bond адгезив',       category: 'Пломбировочные', stock: 6,   min: 3,   unit: 'шт.', used: 14,  price: '2 100 ₽', status: 'ok'       },
  { name: 'Перчатки нитрил S',    category: 'Расходники',     stock: 180, min: 100, unit: 'шт.', used: 320, price: '12 ₽',    status: 'ok'       },
  { name: 'Маски 3-слойные',      category: 'Расходники',     stock: 45,  min: 100, unit: 'шт.', used: 280, price: '8 ₽',     status: 'low'      },
  { name: 'Слюноотсосы',          category: 'Расходники',     stock: 0,   min: 50,  unit: 'шт.', used: 120, price: '4 ₽',     status: 'critical' },
]

export const INVENTORY_CATEGORIES = ['Все', 'Анестетики', 'Пломбировочные', 'Расходники', 'Инструменты']

export const INVENTORY_SUMMARY = [
  { label: 'Позиций всего',    value: '84' },
  { label: 'Заканчивается',    value: '7',         color: T.amber },
  { label: 'Нет на складе',   value: '3',         color: T.red   },
  { label: 'Расход за апрель', value: '48 200 ₽',  color: T.blue  },
]
