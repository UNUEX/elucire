'use client'

import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, Avatar, ProgressBar } from '@/components/ui'
import { PlusIcon, ChevronRight, ToothIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import {
  PATIENT_ANDREEV, PATIENT_VISITS,
  TEETH_UPPER, TEETH_LOWER, TEETH_TREATED, TEETH_PLANNED, TEETH_MISSING,
} from '@/lib/mock-data'

function toothColor(t: number) {
  if (TEETH_TREATED.includes(t)) return T.blue
  if (TEETH_PLANNED.includes(t))  return T.amber
  if (TEETH_MISSING.includes(t))  return T.red
  return T.gray300
}

export default function PatientProfilePage() {
  const p = PATIENT_ANDREEV

  const actions = (
    <div style={{ display: 'flex', gap: 6 }}>
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, border: `1px solid ${T.gray200}`, background: T.white, color: T.gray600, fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>Редактировать</button>
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, background: T.blue, color: T.white, border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
        <PlusIcon size={12} color={T.white} /> Записать
      </button>
    </div>
  )

  return (
    <>
      <Topbar title="Профиль пациента" subtitle={`${p.name} · ID #${p.id}`} actions={actions} />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 14, alignItems: 'start' }}>

          {/* Left panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 16, borderBottom: `1px solid ${T.gray100}`, marginBottom: 16 }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: T.bluePale, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 600, color: T.blue, marginBottom: 10 }}>
                  {p.initials}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: T.gray700, letterSpacing: '-0.2px', textAlign: 'center' }}>{p.name}</div>
                <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>ID #{p.id} · Пациент с 2024</div>
                <div style={{ marginTop: 8 }}><Badge label="Постоянный пациент" color={T.green} /></div>
              </div>
              {[
                { label: 'Дата рождения',    value: `${p.dob} · ${p.age} лет` },
                { label: 'Телефон',           value: p.phone },
                { label: 'Email',             value: p.email },
                { label: 'Лечащий врач',      value: p.doctor },
                { label: 'Следующий приём',   value: p.nextVisit ?? '—' },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 9 }}>
                  <div style={{ fontSize: 12, color: T.gray400 }}>{f.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: T.gray600, textAlign: 'right' }}>{f.value}</div>
                </div>
              ))}
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 12 }}>Финансы</div>
              {[
                { label: 'Всего оплачено', value: p.totalPaid,     color: T.green },
                { label: 'Визитов',        value: String(p.visitsCount) },
                { label: 'Ср. чек',        value: p.avgBill },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ fontSize: 12, color: T.gray400 }}>{f.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: f.color || T.gray700 }}>{f.value}</div>
                </div>
              ))}
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 10 }}>Аллергии и противопоказания</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {p.allergies.map(a => <Badge key={a} label={a} color={T.red} />)}
              </div>
              <div style={{ fontSize: 12, color: T.gray400, marginTop: 10 }}>Примечание: сообщить перед анестезией</div>
            </Card>
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

            {/* Dental chart */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 4 }}>Зубная формула</div>
              <div style={{ fontSize: 12, color: T.gray400, marginBottom: 14 }}>Верхняя и нижняя челюсть</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[TEETH_UPPER, TEETH_LOWER].map((row, ri) => (
                  <div key={ri} style={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
                    {row.map(t => {
                      const color = toothColor(t)
                      const isSpecial = TEETH_TREATED.includes(t) || TEETH_PLANNED.includes(t) || TEETH_MISSING.includes(t)
                      return (
                        <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
                          <div style={{
                            width: 28, height: 32, borderRadius: 6,
                            background: color + (isSpecial ? '20' : '30'),
                            border: `1.5px solid ${color}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            {TEETH_MISSING.includes(t)
                              ? <span style={{ fontSize: 12, color: T.red }}>×</span>
                              : <ToothIcon size={13} color={color} />}
                          </div>
                          <div style={{ fontSize: 9.5, color: T.gray400, fontFamily: "'DM Mono', monospace" }}>{t}</div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 14, marginTop: 14 }}>
                {[
                  { color: T.blue,   label: 'Пролечен'   },
                  { color: T.amber,  label: 'Запланирован'},
                  { color: T.red,    label: 'Удалён'      },
                  { color: T.gray300,label: 'Здоров'      },
                ].map(({ color, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: T.gray500 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </Card>

            {/* Visit history */}
            <Card padding={0}>
              <div style={{ padding: '16px 20px', borderBottom: `1px solid ${T.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>История визитов</div>
                <Badge label={`${PATIENT_VISITS.length} визита`} color={T.gray500} bg={T.gray100} />
              </div>
              {PATIENT_VISITS.map((v, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 14, padding: '12px 20px',
                  borderBottom: i < PATIENT_VISITS.length - 1 ? `1px solid ${T.gray100}` : 'none',
                  cursor: 'pointer',
                }}>
                  <div style={{ width: 100, fontSize: 12, color: T.gray400, fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>{v.date}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: T.gray700 }}>{v.procedure}</div>
                    <div style={{ fontSize: 11.5, color: T.gray400 }}>{v.doctor}</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700 }}>{v.amount}</div>
                  <Badge label={v.status} color={T.green} />
                  <ChevronRight size={14} color={T.gray300} />
                </div>
              ))}
            </Card>

          </div>
        </div>
      </div>
    </>
  )
}
