'use client'

import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, StatCard, Avatar, ProgressBar } from '@/components/ui'
import { UsersIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import { ANALYTICS_WEEKS, ANALYTICS_VISITS, ANALYTICS_NEW_PTS, FORECASTS, DOCTORS } from '@/lib/mock-data'

const W = 480, H = 120
const ptX = (i: number, len: number) => (i / (len - 1)) * W
const ptY = (v: number, max: number) => H - (v / max) * H

export default function AnalyticsPage() {
  const maxV = Math.max(...ANALYTICS_VISITS)
  const visitsPath = ANALYTICS_VISITS.map((v, i) => `${ptX(i, ANALYTICS_VISITS.length)},${ptY(v, maxV)}`).join(' ')
  const newPath    = ANALYTICS_NEW_PTS.map((v, i) => `${ptX(i, ANALYTICS_NEW_PTS.length)},${ptY(v, 14)}`).join(' ')

  return (
    <>
      <Topbar title="Аналитика" subtitle="Апрель — Май 2025" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          <StatCard label="Визитов в апреле"     value="238" delta={{ up: true,  val: '+14% к марту' }} color={T.blue}   icon={<UsersIcon size={16} color={T.blue}   />} />
          <StatCard label="Новых пациентов"       value="49"  delta={{ up: true,  val: '+22%'         }} color={T.green}  icon={<UsersIcon size={16} color={T.green}  />} />
          <StatCard label="Повторные визиты"      value="78%" delta={{ up: true,  val: '+3 пп.'       }} color={T.purple} />
          <StatCard label="Отмены / не пришли"   value="8%"  delta={{ up: false, val: '-2 пп.'       }} color={T.amber}  />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 14, marginBottom: 14 }}>

          {/* Chart */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Динамика визитов</div>
                <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>Всего и новых пациентов по неделям</div>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                {[{ color: T.blue, label: 'Всего' }, { color: T.green, label: 'Новые' }].map(({ color, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: T.gray400 }}>
                    <div style={{ width: 12, height: 3, borderRadius: 2, background: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <svg width="100%" viewBox={`0 0 ${W} ${H + 20}`} preserveAspectRatio="none" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={T.blue}  stopOpacity="0.15"/>
                  <stop offset="100%" stopColor={T.blue}  stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor={T.green} stopOpacity="0.15"/>
                  <stop offset="100%" stopColor={T.green} stopOpacity="0"/>
                </linearGradient>
              </defs>
              <polygon points={`0,${H} ${visitsPath} ${W},${H}`} fill="url(#grad1)" />
              <polyline points={visitsPath} fill="none" stroke={T.blue}  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points={`0,${H} ${newPath} ${W},${H}`}    fill="url(#grad2)" />
              <polyline points={newPath}    fill="none" stroke={T.green} strokeWidth="2"   strokeLinecap="round" strokeLinejoin="round" />
              {ANALYTICS_VISITS.map((v, i) => (
                <circle key={i} cx={ptX(i, ANALYTICS_VISITS.length)} cy={ptY(v, maxV)} r="4" fill={T.blue} stroke={T.white} strokeWidth="2" />
              ))}
              {ANALYTICS_WEEKS.map((w, i) => (
                <text key={i} x={ptX(i, ANALYTICS_WEEKS.length)} y={H + 16} textAnchor="middle" fontSize="10" fill={T.gray400}>{w}</text>
              ))}
            </svg>
          </Card>

          {/* Forecasts */}
          <Card>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 4 }}>Прогнозы</div>
            <div style={{ fontSize: 12, color: T.gray400, marginBottom: 16 }}>На основе исторических данных</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {FORECASTS.map((f, i) => (
                <div key={i} style={{ padding: '12px 14px', background: T.gray50, borderRadius: 10 }}>
                  <div style={{ fontSize: 12, color: T.gray400, marginBottom: 4 }}>{f.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: f.color, letterSpacing: '-0.4px', marginBottom: 8 }}>{f.value}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ProgressBar value={f.confidence} color={f.color} height={4} />
                    <div style={{ fontSize: 11, color: T.gray400, flexShrink: 0 }}>{f.confidence}%</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Doctor performance */}
        <Card padding={0}>
          <div style={{ padding: '14px 20px', borderBottom: `1px solid ${T.gray100}` }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Эффективность врачей</div>
          </div>
          <div style={{ padding: '0 20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 120px', gap: 0, padding: '10px 0', borderBottom: `1px solid ${T.gray100}` }}>
              {['Врач', 'Визитов', 'Выручка', 'Рейтинг', 'Загрузка'].map(h => (
                <div key={h} style={{ fontSize: 11, fontWeight: 600, color: T.gray400, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{h}</div>
              ))}
            </div>
            {DOCTORS.map((d, i) => (
              <div key={d.id} style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 120px', gap: 0,
                padding: '14px 0',
                borderBottom: i < DOCTORS.length - 1 ? `1px solid ${T.gray100}` : 'none',
                alignItems: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar initials={d.initials} color={d.color} size={32} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: T.gray700 }}>{d.name}</div>
                    <div style={{ fontSize: 11.5, color: T.gray400 }}>{d.specialty}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>{d.visits}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700 }}>{d.revenue}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: T.amber }}>★</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: T.gray700 }}>{d.rating}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ flex: 1 }}><ProgressBar value={d.load} color={d.load > 80 ? T.green : T.blue} height={6} /></div>
                  <div style={{ fontSize: 12, color: T.gray400, flexShrink: 0, width: 30 }}>{d.load}%</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </>
  )
}
