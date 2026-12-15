'use client'

import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, Avatar, StatCard, ProgressBar, MiniBar } from '@/components/ui'
import { CalIcon, ChartBarIcon, UsersIcon, DotIcon, TrendIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import {
  APPOINTMENTS_TODAY, DOCTORS, ATTENTION_ITEMS, REVENUE_WEEK,
} from '@/lib/mock-data'

const STATUS_LABEL: Record<string, string> = {
  confirmed:  'Подтверждён',
  inprogress: 'Идёт приём',
  waiting:    'Ожидание',
}
const STATUS_COLOR: Record<string, string> = {
  confirmed:  T.green,
  inprogress: T.blue,
  waiting:    T.amber,
}
const APPT_COLOR: Record<string, string> = {
  confirmed:  T.green,
  inprogress: T.blue,
  waiting:    T.amber,
}

export default function DashboardPage() {
  return (
    <>
      <Topbar title="Дашборд" subtitle="Пятница, 2 мая 2025" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
          <StatCard label="Приёмов сегодня" value="14"       delta={{ up: true,  val: '+2 к вчера'     }} color={T.blue}   icon={<CalIcon      size={16} color={T.blue}   />} />
          <StatCard label="Выручка сегодня" value="124 400 ₽" delta={{ up: true,  val: '+18% к плану'  }} color={T.green}  icon={<ChartBarIcon size={16} color={T.green}  />} />
          <StatCard label="Новых пациентов" value="3"                                                       color={T.purple} icon={<UsersIcon    size={16} color={T.purple} />} />
          <StatCard label="Не пришли"       value="1"         delta={{ up: false, val: 'из 14 записей' }} color={T.red}    icon={<DotIcon      size={12} color={T.red}    />} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 14 }}>

          {/* Appointments */}
          <Card padding={0}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${T.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Приёмы сегодня</div>
              <Badge label="14 всего" color={T.blue} />
            </div>
            <div>
              {APPOINTMENTS_TODAY.map((a, i) => (
                <div key={a.id} style={{
                  display: 'flex', alignItems: 'center', gap: 14, padding: '11px 20px',
                  borderBottom: i < APPOINTMENTS_TODAY.length - 1 ? `1px solid ${T.gray100}` : 'none',
                  background: a.status === 'inprogress' ? T.bluePale : 'transparent',
                }}>
                  <div style={{ width: 44, fontSize: 12.5, fontWeight: 600, color: T.gray500, fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>
                    {a.time}
                  </div>
                  <div style={{ width: 3, height: 32, borderRadius: 2, background: APPT_COLOR[a.status], flexShrink: 0 }} />
                  <Avatar initials={a.patientName.slice(0, 2)} color={a.status === 'inprogress' ? T.blue : T.gray500} size={30} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: T.gray700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {a.patientName}
                    </div>
                    <div style={{ fontSize: 11.5, color: T.gray400 }}>{a.procedure}</div>
                  </div>
                  <div style={{ fontSize: 11.5, color: T.gray400, flexShrink: 0 }}>{a.doctor}</div>
                  <Badge label={STATUS_LABEL[a.status]} color={STATUS_COLOR[a.status]} />
                </div>
              ))}
            </div>
          </Card>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Doctors load */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 14 }}>Загрузка врачей</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {DOCTORS.map((d) => (
                  <div key={d.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500, color: T.gray600 }}>{d.name.split(' ')[0] + ' ' + d.name.split(' ')[1]?.charAt(0) + '.'}</div>
                      <div style={{ fontSize: 12, color: T.gray400 }}>{d.appointments} приёмов · {d.revenue}</div>
                    </div>
                    <ProgressBar value={d.load} color={d.load > 80 ? T.green : d.load > 60 ? T.blue : T.amber} height={6} />
                    <div style={{ fontSize: 11, color: T.gray400, marginTop: 3, textAlign: 'right' }}>{d.load}% загрузки</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Revenue */}
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 12, color: T.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.3px', marginBottom: 4 }}>Выручка, 7 дней</div>
                  <div style={{ fontSize: 22, fontWeight: 600, color: T.gray700, letterSpacing: '-0.4px' }}>624 800 ₽</div>
                </div>
                <Badge label="+12%" color={T.green} />
              </div>
              <MiniBar data={REVENUE_WEEK} color={T.blue} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                {['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d => (
                  <div key={d} style={{ flex: 1, textAlign: 'center', fontSize: 10, color: T.gray400 }}>{d}</div>
                ))}
              </div>
            </Card>

            {/* Attention */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 12 }}>Требует внимания</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {ATTENTION_ITEMS.map((t, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: T.gray50, borderRadius: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: 12.5, color: T.gray600 }}>{t.text}</div>
                    <Badge label={t.badge} color={t.color} />
                  </div>
                ))}
              </div>
            </Card>

          </div>
        </div>
      </div>
    </>
  )
}
