interface IconProps {
  size?: number
  color?: string
  className?: string
}

export function GridIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="6" height="6" rx="1.5" fill={color} fillOpacity=".9"/>
      <rect x="9" y="1" width="6" height="6" rx="1.5" fill={color} fillOpacity=".9"/>
      <rect x="1" y="9" width="6" height="6" rx="1.5" fill={color} fillOpacity=".9"/>
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill={color} fillOpacity=".9"/>
    </svg>
  )
}

export function CalIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="1" y="2.5" width="14" height="12" rx="2" stroke={color} strokeWidth="1.4"/>
      <path d="M5 1v3M11 1v3M1 6.5h14" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

export function UsersIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="6" cy="5" r="3" stroke={color} strokeWidth="1.4"/>
      <path d="M1 14c0-2.761 2.239-4 5-4s5 1.239 5 4" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M11 7c1.657 0 3 1.343 3 3" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="11" cy="4" r="2" stroke={color} strokeWidth="1.4"/>
    </svg>
  )
}

export function ClipIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="1.5" width="12" height="13" rx="2" stroke={color} strokeWidth="1.4"/>
      <path d="M5.5 1.5v2h5v-2" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M5 7.5h6M5 10.5h4" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

export function ChartBarIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="1" y="9" width="4" height="5" rx="1" fill={color} fillOpacity=".9"/>
      <rect x="6" y="5" width="4" height="9" rx="1" fill={color} fillOpacity=".9"/>
      <rect x="11" y="2" width="4" height="12" rx="1" fill={color} fillOpacity=".9"/>
    </svg>
  )
}

export function TrendIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M1 12L5.5 7l3 3L14 3" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 3h4v4" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function BoxIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 1L14.5 4.5v7L8 15 1.5 11.5v-7L8 1z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M8 1v14M1.5 4.5L8 8l6.5-3.5" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  )
}

export function MagIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="5" stroke={color} strokeWidth="1.4"/>
      <path d="M11 11l3 3" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  )
}

export function BellIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 1C5.791 1 4 2.791 4 5v3.5L2.5 10h11L12 8.5V5c0-2.209-1.791-4-4-4z" stroke={color} strokeWidth="1.4"/>
      <path d="M6 12c0 1.105.895 2 2 2s2-.895 2-2" stroke={color} strokeWidth="1.4"/>
    </svg>
  )
}

export function PlusIcon({ size = 14, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M7 2v10M2 7h10" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

export function ChevronRight({ size = 14, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M5 3l4 4-4 4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function ToothIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <path d="M9 2C6.5 2 4 3.5 4 6c0 1.5.5 3 1 4.5.5 1.5 1 4.5 2 4.5.8 0 1-1.5 2-1.5s1.2 1.5 2 1.5c1 0 1.5-3 2-4.5S14 7.5 14 6c0-2.5-2.5-4-5-4z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  )
}

export function DotIcon({ size = 8, color = '#10B981' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8">
      <circle cx="4" cy="4" r="4" fill={color}/>
    </svg>
  )
}
