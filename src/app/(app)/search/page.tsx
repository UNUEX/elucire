'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, Avatar } from '@/components/ui'
import { MagIcon, ChevronRight } from '@/components/ui/icons'
import { T } from '@/lib/tokens'

const RESULTS = {
  patient: [
    { name: 'Голубев Игорь Сергеевич',    id: '#00319', meta: 'Последний визит: 2 мая 2025',  tag: 'Идёт приём', tagColor: T.blue   },
    { name: 'Голубева Наталья Ивановна',   id: '#00204', meta: 'Последний визит: 12 марта 2025', tag: 'Постоянный',tagColor: T.green  },
    { name: 'Голубев Андрей Петрович',     id: '#00412', meta: 'Последний визит: 28 января 2025',tag: 'Неактивный',tagColor: T.gray400},
  ],
  appt: [
    { name: 'Голубев Игорь — 10:30',  id: '2 мая 2025',   meta: 'Климова Е. · Удаление зуба',    tag: 'Завершён', tagColor: T.green },
    { name: 'Голубев Игорь — 14 мар', id: '14 мар 2025',  meta: 'Смирнов В. · Лечение кариеса', tag: 'Завершён', tagColor: T.green },
  ],
  doc: [
    { name: 'Карта Голубева И.С.',     id: 'Обновлена сегодня', meta: 'Диагноз K02.1 · Зуб 36',  tag: 'Открыть', tagColor: T.blue },
  ],
}

const TABS = [
  { id: 'patient', label: 'Пациенты',  count: 3 },
  { id: 'appt',    label: 'Приёмы',    count: 2 },
  { id: 'doc',     label: 'Документы', count: 1 },
]

const SUGGESTIONS = [
  { text: 'Голубев Игорь',                         type: 'Пациент'  },
  { text: 'Голубев — история лечения зуба 36',     type: 'Медкарта' },
  { text: 'Голубева Наталья — следующий визит',     type: 'Запись'   },
  { text: 'Снимки Голубев И. 2025',                 type: 'Снимки'   },
]

const RECENT = [
  { text: 'Загрузка Климовой в апреле',   type: 'Аналитика' },
  { text: 'Дмитрова Анна Владимировна',   type: 'Пациент'   },
  { text: 'Остатки Filtek Z350',           type: 'Склад'     },
  { text: 'Выручка за первый квартал',     type: 'Финансы'   },
]

const TYPE_COLOR: Record<string, string> = {
  Пациент: T.blue, Медкарта: T.purple, Запись: T.green,
  Снимки: T.amber, Аналитика: T.blue, Склад: T.green, Финансы: T.green,
}

export default function SearchPage() {
  const [query, setQuery] = useState('Голубев')
  const [activeTab, setActiveTab] = useState('patient')

  return (
    <>
      <Topbar title="Умный поиск" subtitle="Найдите пациента, приём, снимок или данные" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>

          {/* Search bar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: T.white, border: `1.5px solid ${T.blue}`,
            borderRadius: 12, padding: '0 16px', marginBottom: 20,
            boxShadow: `0 0 0 4px ${T.blue}12`,
          }}>
            <MagIcon size={18} color={T.blue} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={{
                flex: 1, border: 'none', outline: 'none', fontSize: 15,
                padding: '14px 0', fontFamily: "'DM Sans', sans-serif",
                color: T.gray700, background: 'transparent', letterSpacing: '-0.1px',
              }}
              placeholder="Поиск по пациентам, приёмам, карточкам..."
            />
            <div style={{ display: 'flex', gap: 6 }}>
              {['Пациент', 'Приём', 'Врач', 'Документ'].map(f => (
                <button key={f} style={{
                  height: 26, padding: '0 9px', borderRadius: 6,
                  border: `1px solid ${T.gray200}`, background: T.white,
                  color: T.gray400, fontSize: 11.5, cursor: 'pointer',
                }}>{f}</button>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          {query && (
            <Card padding={0} style={{ marginBottom: 16 }}>
              <div style={{ padding: '10px 0' }}>
                {SUGGESTIONS.map((s, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '9px 16px',
                    cursor: 'pointer',
                    borderBottom: i < SUGGESTIONS.length - 1 ? `1px solid ${T.gray100}` : 'none',
                  }}>
                    <MagIcon size={14} color={T.gray300} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 13.5, color: T.gray700 }}>
                        <span style={{ fontWeight: 600, color: T.blue }}>{query}</span>
                        {s.text.slice(query.length)}
                      </span>
                    </div>
                    <Badge label={s.type} color={TYPE_COLOR[s.type] || T.gray500} />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0, borderBottom: `1px solid ${T.gray200}`, marginBottom: 16 }}>
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                height: 38, padding: '0 16px', border: 'none', background: 'transparent',
                fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400,
                color: activeTab === tab.id ? T.blue : T.gray500,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                borderBottom: activeTab === tab.id ? `2px solid ${T.blue}` : '2px solid transparent',
                marginBottom: -1,
              }}>
                {tab.label}
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: '1px 6px', borderRadius: 99,
                  background: activeTab === tab.id ? T.blue : T.gray100,
                  color: activeTab === tab.id ? T.white : T.gray400,
                }}>{tab.count}</span>
              </button>
            ))}
            <div style={{ marginLeft: 'auto', padding: '0 8px', display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: T.gray400 }}>6 результатов</span>
            </div>
          </div>

          {/* Results */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
            {(RESULTS[activeTab as keyof typeof RESULTS] || []).map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                background: T.white, border: `1px solid ${T.gray200}`,
                borderRadius: 10, padding: '14px 16px', cursor: 'pointer',
              }}>
                <Avatar initials={r.name.slice(0, 2)} color={T.blue} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.gray700 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>{r.id} · {r.meta}</div>
                </div>
                <Badge label={r.tag} color={r.tagColor} />
                <ChevronRight size={14} color={T.gray300} />
              </div>
            ))}
          </div>

          {/* Recent */}
          <div>
            <div style={{ fontSize: 12, color: T.gray400, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 10 }}>Недавние поиски</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {RECENT.map((r, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 7, padding: '7px 12px',
                  background: T.white, border: `1px solid ${T.gray200}`, borderRadius: 8,
                  cursor: 'pointer', fontSize: 13, color: T.gray600,
                }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="6" r="5" stroke={T.gray300} strokeWidth="1.3"/>
                    <path d="M6 4v2.5l1.5 1" stroke={T.gray400} strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                  {r.text}
                  <Badge label={r.type} color={TYPE_COLOR[r.type] || T.gray500} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
