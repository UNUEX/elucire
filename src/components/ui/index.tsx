'use client'

import { T } from '@/lib/tokens'
import { ChartBarIcon, CalIcon, UsersIcon } from './icons'

// ─── Badge ────────────────────────────────────────────────────
interface BadgeProps {
  label: string
  color?: string
  bg?: string
}
export function Badge({ label, color = T.blue, bg }: BadgeProps) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 8px', borderRadius: 99,
      fontSize: 11.5, fontWeight: 500,
      color, background: bg || color + '18',
      letterSpacing: '0.1px', whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  )
}

// ─── Card ─────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode
  style?: React.CSSProperties
  padding?: number
}
export function Card({ children, style, padding = 20 }: CardProps) {
  return (
    <div style={{
      background: T.white,
      border: `1px solid ${T.gray200}`,
      borderRadius: 12,
      padding,
      ...style,
    }}>
      {children}
    </div>
  )
}

// ─── Avatar ───────────────────────────────────────────────────
interface AvatarProps {
  initials: string
  color?: string
  size?: number
}
export function Avatar({ initials, color = T.blue, size = 32 }: AvatarProps) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color + '20',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.35, fontWeight: 600, color,
      flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

// ─── ProgressBar ──────────────────────────────────────────────
interface ProgressBarProps {
  value: number
  max?: number
  color?: string
  height?: number
}
export function ProgressBar({ value, max = 100, color = T.blue, height = 5 }: ProgressBarProps) {
  return (
    <div style={{ background: T.gray200, borderRadius: 99, height, overflow: 'hidden', width: '100%' }}>
      <div style={{
        width: `${(value / max) * 100}%`, height: '100%',
        background: color, borderRadius: 99, transition: 'width 0.3s',
      }} />
    </div>
  )
}

// ─── StatCard ─────────────────────────────────────────────────
interface StatCardProps {
  label: string
  value: string
  delta?: { up: boolean; val: string }
  color?: string
  icon?: React.ReactNode
}
export function StatCard({ label, value, delta, color = T.blue, icon }: StatCardProps) {
  return (
    <Card style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 12, color: T.gray400, fontWeight: 500, letterSpacing: '0.3px', textTransform: 'uppercase', marginBottom: 8 }}>
            {label}
          </div>
          <div style={{ fontSize: 26, fontWeight: 600, color: T.gray700, letterSpacing: '-0.5px', lineHeight: 1 }}>
            {value}
          </div>
          {delta && (
            <div style={{ fontSize: 12, color: delta.up ? T.green : T.red, marginTop: 6, fontWeight: 500 }}>
              {delta.up ? '↑' : '↓'} {delta.val}
            </div>
          )}
        </div>
        {icon && (
          <div style={{ width: 36, height: 36, borderRadius: 10, background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}

// ─── MiniBar ──────────────────────────────────────────────────
interface MiniBarProps {
  data: number[]
  color?: string
}
export function MiniBar({ data, color = T.blue }: MiniBarProps) {
  const max = Math.max(...data)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 40 }}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(v / max) * 100}%`,
          background: color,
          borderRadius: '3px 3px 0 0',
          opacity: i === data.length - 1 ? 1 : 0.35,
          minHeight: 4,
        }} />
      ))}
    </div>
  )
}

// ─── Spark ────────────────────────────────────────────────────
interface SparkProps {
  data: number[]
  color?: string
}
export function Spark({ data, color = T.blue }: SparkProps) {
  const w = 80, h = 32
  const min = Math.min(...data), max = Math.max(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min + 0.001)) * h
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
