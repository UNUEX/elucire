'use client'

import { DoctorTopbar } from '@/components/layout/DoctorTopbar'
import { Card, Badge } from '@/components/ui'
import { D } from '@/lib/doctor-tokens'

const NOTIFS = [
  { type: 'alert',    title: 'Аллергия у пациента',        body: 'Голубев Игорь (10:30) — аллергия на лидокаин. Используйте альтернативный анестетик.',  time: 'Сейчас',   color: D.red,    bg: '#FEF2F2', icon: '⚠' },
  { type: 'reminder', title: 'Следующий приём через 30 мин', body: 'Дмитрова Анна (11:30) — первичный осмотр. Кабинет № 2.',                               time: '11:00',    color: D.teal,   bg: D.tealPale, icon: '🕐' },
  { type: 'info',     title: 'Снимок готов',                body: 'Прицельный снимок зуба 38 (Голубев И.) загружен в медкарту.',                           time: '10:35',    color: D.blue,   bg: D.bluePale, icon: '📎' },
  { type: 'system',   title: 'Новый пациент записан',       body: 'Зотов Александр Михайлович записан на субботу 3 мая в 10:00 к вам.',                    time: '09:50',    color: D.purple, bg: '#F5F3FF',  icon: '👤' },
  { type: 'reminder', title: 'Подтвердите запись',           body: 'Казанцев Роман Валерьевич ждёт подтверждения визита 7 мая.',                            time: 'Вчера',    color: D.amber,  bg: '#FFFBEB',  icon: '✉' },
  { type: 'system',   title: 'Материалы заканчиваются',      body: 'На складе осталось мало анестетика Ультракаин DS. Сообщено администратору.',            time: 'Вчера',    color: D.amber,  bg: '#FFFBEB',  icon: '📦' },
  { type: 'info',     title: 'Ефимов П. оценил визит',       body: 'Ефимов Павел оставил оценку 5★ после приёма 1 мая. Спасибо за работу!',               time: '1 мая',    color: D.green,  bg: D.greenPale, icon: '★' },
]

export default function DoctorNotificationsPage() {
  return (
    <>
      <DoctorTopbar title="Уведомления" subtitle="2 новых сегодня" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ maxWidth: 720 }}>

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            {['Все', 'Важные', 'Напоминания', 'Система'].map((tab, i) => (
              <button key={tab} style={{
                height: 30, padding: '0 14px', borderRadius: 7,
                border: `1px solid ${i === 0 ? D.teal : D.gray200}`,
                background: i === 0 ? D.teal : '#fff',
                color: i === 0 ? '#fff' : D.gray500,
                fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
              }}>{tab}</button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {NOTIFS.map((n, i) => (
              <div key={i} style={{
                display: 'flex', gap: 14, padding: '16px 18px',
                background: i < 2 ? n.bg : '#fff',
                border: `1px solid ${i < 2 ? n.color + '30' : D.gray200}`,
                borderRadius: 12,
                borderLeft: `4px solid ${n.color}`,
                cursor: 'pointer',
              }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: n.bg, border: `1px solid ${n.color + '30'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700 }}>{n.title}</div>
                    <div style={{ fontSize: 12, color: D.gray400, flexShrink: 0, marginLeft: 12 }}>{n.time}</div>
                  </div>
                  <div style={{ fontSize: 13, color: D.gray500, lineHeight: 1.55 }}>{n.body}</div>
                </div>
                {i < 2 && (
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.color, flexShrink: 0, marginTop: 4 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
