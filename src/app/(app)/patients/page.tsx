'use client'

import Link from 'next/link'
import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, Avatar } from '@/components/ui'
import { PlusIcon, ChevronRight, MagIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import { PATIENT_ANDREEV } from '@/lib/mock-data'

// Extended mock patient list
const PATIENTS = [
  { id: '00241', name: 'Андреев Сергей Николаевич',  initials: 'АС', lastVisit: '28 апр 2025', doctor: 'Климова Е.',  status: 'active',   tag: 'Постоянный',  tagColor: T.green  },
  { id: '00319', name: 'Голубев Игорь Сергеевич',    initials: 'ГИ', lastVisit: '2 мая 2025',  doctor: 'Климова Е.',  status: 'inprogress', tag: 'Идёт приём', tagColor: T.blue   },
  { id: '00204', name: 'Белова Мария Ивановна',      initials: 'БМ', lastVisit: '12 мар 2025', doctor: 'Смирнов В.', status: 'active',   tag: 'Постоянный',  tagColor: T.green  },
  { id: '00178', name: 'Дмитрова Анна Владимировна', initials: 'ДА', lastVisit: '2 мая 2025',  doctor: 'Петров А.',   status: 'new',      tag: 'Новый',       tagColor: T.purple },
  { id: '00412', name: 'Ефимов Павел Андреевич',     initials: 'ЕП', lastVisit: '1 мая 2025',  doctor: 'Смирнов В.', status: 'active',   tag: 'Постоянный',  tagColor: T.green  },
  { id: '00095', name: 'Жукова Светлана Петровна',   initials: 'ЖС', lastVisit: '1 мая 2025',  doctor: 'Климова Е.',  status: 'active',   tag: 'VIP',         tagColor: T.amber  },
]

export default function PatientsPage() {
  const actions = (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: T.white, border: `1px solid ${T.gray200}`,
        borderRadius: 8, padding: '0 12px', height: 32,
      }}>
        <MagIcon size={14} color={T.gray400} />
        <input placeholder="Найти пациента..." style={{ border: 'none', outline: 'none', fontSize: 13, color: T.gray600, background: 'transparent', width: 180 }} />
      </div>
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, background: T.blue, color: T.white, border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
        <PlusIcon size={12} color={T.white} /> Новый пациент
      </button>
    </div>
  )

  return (
    <>
      <Topbar title="Пациенты" subtitle={`${PATIENTS.length} пациентов`} actions={actions} />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <Card padding={0}>
          {/* Table header */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 40px', gap: 0, padding: '10px 20px', background: T.gray50, borderBottom: `1px solid ${T.gray100}` }}>
            {['Пациент', 'Последний визит', 'Врач', 'Статус', ''].map(h => (
              <div key={h} style={{ fontSize: 11, fontWeight: 600, color: T.gray400, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{h}</div>
            ))}
          </div>

          {PATIENTS.map((p, i) => (
            <Link key={p.id} href={`/patients/${p.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 40px', gap: 0,
                padding: '14px 20px', alignItems: 'center',
                borderBottom: i < PATIENTS.length - 1 ? `1px solid ${T.gray100}` : 'none',
                cursor: 'pointer', transition: 'background 0.1s',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = T.gray50)}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar initials={p.initials} color={T.blue} size={36} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: T.gray700 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: T.gray400 }}>ID #{p.id}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: T.gray500 }}>{p.lastVisit}</div>
                <div style={{ fontSize: 13, color: T.gray500 }}>{p.doctor}</div>
                <div><Badge label={p.tag} color={p.tagColor} /></div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <ChevronRight size={14} color={T.gray300} />
                </div>
              </div>
            </Link>
          ))}
        </Card>
      </div>
    </>
  )
}
