'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'

// ── Tokens ────────────────────────────────────────────────────
const C = {
  // Hero (dark)
  bg: '#040d1a', cyan: '#06b6d4', cyanLight: '#22d3ee',
  blue: '#2563EB', indigo: '#6366f1',
  // Light palette
  cream: '#fef9f3', sand: '#f5ede0', warm: '#FFF1E5',
  rose: '#ffe4e6', mint: '#d1fae5', sky: '#dbeafe',
  ink: '#0a1628', graphite: '#334155',
  textDim: '#64748b', textMid: '#475569',
}

const HERO_WORDS = ['умнее', 'быстрее', 'точнее', 'чище', 'сильнее']

// ── Three.js Canvas Hero Background ───────────────────────────
function ThreeBackground() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = canvas.width = canvas.offsetWidth * 2
    let h = canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
    }))

    let mouseX = canvas.offsetWidth / 2
    let mouseY = canvas.offsetHeight / 2
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }
    canvas.addEventListener('mousemove', onMove)

    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.offsetWidth) p.vx *= -1
        if (p.y < 0 || p.y > canvas.offsetHeight) p.vy *= -1

        // Mouse attraction
        const dx = mouseX - p.x, dy = mouseY - p.y
        const dist = Math.sqrt(dx*dx + dy*dy)
        if (dist < 200) {
          p.x += dx * 0.0008
          p.y += dy * 0.0008
        }
      })

      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const dx = p.x - q.x, dy = p.y - q.y
          const dist = Math.sqrt(dx*dx + dy*dy)
          if (dist < 140) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 140) * 0.25})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        })
      })

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(103, 232, 249, 0.7)'
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth * 2
      h = canvas.height = canvas.offsetHeight * 2
      ctx.scale(2, 2)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'auto' }} />
}

// ── Scroll reveal hook ────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

// ── Nav ───────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:100,
      display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'0 60px', height:64,
      background: scrolled ? 'rgba(255,250,245,0.78)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
      transition:'all 0.4s ease',
    }}>
      <div style={{ display:'flex', alignItems:'center', gap:9 }}>
        <div style={{ width:9, height:9, borderRadius:'50%', background:'#0891b2', boxShadow:'0 0 12px #0891b2' }} />
        <span style={{ fontFamily:"'Fraunces',serif", fontSize:22, fontWeight:600, color: scrolled ? C.ink : '#fff', letterSpacing:'-0.4px', fontStyle:'italic' }}>Elucire</span>
      </div>
      <ul style={{ display:'flex', gap:36, listStyle:'none' }}>
        {[['#roles','Возможности'],['#features','Функции'],['#interface','Интерфейс'],['#pricing','Тарифы']].map(([href,label])=>(
          <li key={href}>
            <a href={href} style={{ fontSize:14, color: scrolled ? C.textMid : 'rgba(255,255,255,0.65)', textDecoration:'none', transition:'color 0.2s', fontFamily:"'Inter',sans-serif", fontWeight:400 }}
              onMouseEnter={e=>(e.currentTarget.style.color = scrolled ? C.ink : '#fff')}
              onMouseLeave={e=>(e.currentTarget.style.color = scrolled ? C.textMid : 'rgba(255,255,255,0.65)')}
            >{label}</a>
          </li>
        ))}
      </ul>
      <div style={{ display:'flex', gap:10 }}>
        <Link href="/login">
          <button style={{ height:38, padding:'0 18px', borderRadius:99, border: scrolled ? '1px solid rgba(0,0,0,0.12)' : '1px solid rgba(255,255,255,0.18)', background:'transparent', color: scrolled ? C.ink : 'rgba(255,255,255,0.85)', fontSize:13.5, cursor:'pointer', transition:'all 0.2s', fontFamily:"'Inter',sans-serif", fontWeight:500 }}>Войти</button>
        </Link>
        <Link href="/login">
          <button style={{ height:38, padding:'0 20px', borderRadius:99, background: C.ink, color:'#fff', border:'none', fontSize:13.5, fontWeight:500, cursor:'pointer', fontFamily:"'Inter',sans-serif", transition:'all .2s', display:'flex', alignItems:'center', gap:6 }}
            onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(-1px)'}}
            onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(0)'}}
          >Попробовать <span>→</span></button>
        </Link>
      </div>
    </nav>
  )
}

// ── Animated Word ─────────────────────────────────────────────
function AnimatedWord() {
  const [idx, setIdx] = useState(0)
  const [animating, setAnimating] = useState(false)
  useEffect(() => {
    const i = setInterval(() => {
      setAnimating(true)
      setTimeout(() => { setIdx(x => (x+1) % HERO_WORDS.length); setAnimating(false) }, 350)
    }, 2400)
    return () => clearInterval(i)
  }, [])
  return (
    <span style={{
      display:'inline-block', fontStyle:'italic',
      backgroundImage: 'linear-gradient(135deg, #67e8f9 0%, #c084fc 100%)',
      backgroundClip: 'text',
      WebkitBackgroundClip:'text',
      WebkitTextFillColor:'transparent',
      color: 'transparent',
      opacity: animating ? 0 : 1,
      transform: animating ? 'translateY(12px)' : 'translateY(0)',
      transition:'opacity 0.35s ease, transform 0.35s ease',
    }}>{HERO_WORDS[idx]}</span>
  )
}

// ── MockDashboard for hero ────────────────────────────────────
function MockDashboard() {
  const [tick, setTick] = useState(0)
  useEffect(() => { const t = setInterval(() => setTick(x => x+1), 3000); return () => clearInterval(t) }, [])
  const appts = [
    { time:'09:00', name:'Андреев С.', proc:'Чистка', status:'done', color:'#10B981' },
    { time:'10:30', name:'Голубев И.', proc:'Удаление', status:'active', color:'#06b6d4' },
    { time:'11:15', name:'Дмитрова А.', proc:'Осмотр', status:'next', color:'#F59E0B' },
    { time:'12:00', name:'Ефимов П.', proc:'Протез', status:'wait', color:'#6366f1' },
  ]
  const bars = [62,78,54,88,96,72,100]
  const animBars = bars.map((v,i) => tick % 2 === 0 ? v : Math.min(100, v + (i*3) % 15))
  return (
    <div style={{
      width:'100%', maxWidth:620, borderRadius:20, overflow:'hidden',
      border:'1px solid rgba(255,255,255,0.08)',
      boxShadow:'0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(6,182,212,0.1)',
      background:'rgba(7,16,32,0.85)', backdropFilter:'blur(12px)',
      fontFamily:"'Inter',sans-serif",
    }}>
      <div style={{ height:40, background:'rgba(4,13,26,0.9)', display:'flex', alignItems:'center', padding:'0 14px', gap:6, borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
        {['#FF5F57','#FFBD2E','#28C840'].map((c,i)=> <div key={i} style={{ width:10, height:10, borderRadius:'50%', background:c }} />)}
        <div style={{ marginLeft:10, display:'flex', alignItems:'center', gap:6, background:'rgba(255,255,255,0.04)', borderRadius:6, padding:'4px 10px' }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'#06b6d4' }} />
          <span style={{ fontSize:11, color:'rgba(255,255,255,0.3)', fontFamily:"'JetBrains Mono',monospace" }}>app.elucire.ru</span>
        </div>
      </div>
      <div style={{ display:'flex', height:440 }}>
        <div style={{ width:164, background:'rgba(10,21,37,0.6)', padding:'16px 0', borderRight:'1px solid rgba(255,255,255,0.04)', flexShrink:0 }}>
          <div style={{ padding:'0 14px 14px', display:'flex', alignItems:'center', gap:7, borderBottom:'1px solid rgba(255,255,255,0.05)', marginBottom:10 }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:'#06b6d4' }} />
            <span style={{ fontFamily:"'Fraunces',serif", fontSize:14, fontWeight:600, color:'#fff', fontStyle:'italic' }}>Elucire</span>
          </div>
          {[{label:'Дашборд',active:true},{label:'Расписание'},{label:'Пациенты'},{label:'Финансы'},{label:'Аналитика'},{label:'Склад'}].map(({label,active})=>(
            <div key={label} style={{ padding:'7px 14px', fontSize:12, color:active?'#fff':'rgba(255,255,255,0.3)', display:'flex', alignItems:'center', gap:8, background:active?'rgba(255,255,255,0.05)':'transparent' }}>
              {active && <div style={{ width:3, height:12, background:'#06b6d4', borderRadius:2, marginLeft:-3, marginRight:5 }} />}
              <div style={{ width:13, height:13, borderRadius:3, background:active?'rgba(6,182,212,0.5)':'rgba(255,255,255,0.1)' }} />{label}
            </div>
          ))}
        </div>
        <div style={{ flex:1, padding:16, overflow:'hidden' }}>
          <div style={{ fontSize:13, fontWeight:600, color:'#fff', marginBottom:12 }}>Дашборд · 2 мая 2025</div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8, marginBottom:12 }}>
            {[{l:'Приёмов',v:'14',d:'↑ +2',c:'#06b6d4'},{l:'Выручка',v:'124К',d:'↑ +18%',c:'#10B981'},{l:'Новых',v:'3',d:'пациент',c:'#6366f1'},{l:'Нагрузка',v:'87%',d:'↑ норм.',c:'#F59E0B'}].map(s=>(
              <div key={s.l} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.05)', borderRadius:10, padding:'10px' }}>
                <div style={{ fontSize:9.5, color:'rgba(255,255,255,0.3)', textTransform:'uppercase', marginBottom:4 }}>{s.l}</div>
                <div style={{ fontSize:18, fontWeight:700, color:'#fff' }}>{s.v}</div>
                <div style={{ fontSize:9.5, color:s.c, marginTop:2 }}>{s.d}</div>
              </div>
            ))}
          </div>
          <div style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.05)', borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <div style={{ fontSize:10.5, fontWeight:600, color:'rgba(255,255,255,0.4)', marginBottom:8 }}>Приёмы сегодня</div>
            {appts.map((a,i)=>(
              <div key={i} style={{ display:'flex', alignItems:'center', gap:9, padding:'5px 0', borderBottom:i<appts.length-1?'1px solid rgba(255,255,255,0.04)':'none' }}>
                <div style={{ width:30, fontSize:9.5, color:'rgba(255,255,255,0.3)', fontFamily:"'JetBrains Mono',monospace" }}>{a.time}</div>
                <div style={{ width:3, height:20, background:a.color, borderRadius:2 }} />
                <div style={{ width:20, height:20, borderRadius:'50%', background:a.color+'22', display:'flex', alignItems:'center', justifyContent:'center', fontSize:8, color:a.color, fontWeight:700 }}>{a.name.slice(0,2)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:10.5, fontWeight:500, color:'rgba(255,255,255,0.75)' }}>{a.name}</div>
                  <div style={{ fontSize:9.5, color:'rgba(255,255,255,0.3)' }}>{a.proc}</div>
                </div>
                <div style={{ fontSize:9.5, color:a.color, background:a.color+'18', padding:'2px 7px', borderRadius:99 }}>
                  {a.status==='done'?'Завершён':a.status==='active'?'Идёт':a.status==='next'?'Следующий':'Ожидание'}
                </div>
              </div>
            ))}
          </div>
          <div style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.05)', borderRadius:10, padding:'10px 12px' }}>
            <div style={{ fontSize:10.5, fontWeight:600, color:'rgba(255,255,255,0.4)', marginBottom:8 }}>Выручка, 7 дней</div>
            <div style={{ display:'flex', alignItems:'flex-end', gap:5, height:36 }}>
              {animBars.map((v,i)=>(
                <div key={i} style={{ flex:1, height:`${v}%`, background:i===6?'#06b6d4':'rgba(6,182,212,0.3)', borderRadius:'3px 3px 0 0', transition:'height 0.8s ease', minHeight:3 }} />
              ))}
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:5 }}>
              {['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=> <div key={d} style={{ flex:1, textAlign:'center', fontSize:8.5, color:'rgba(255,255,255,0.2)' }}>{d}</div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── HERO (dark with three.js) ─────────────────────────────────
function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])
  return (
    <section style={{ minHeight:'100vh', background:C.bg, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'120px 60px 80px', position:'relative', overflow:'hidden' }}>
      <ThreeBackground />
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', backgroundImage:'linear-gradient(rgba(6,182,212,0.04)1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.04)1px,transparent 1px)', backgroundSize:'56px 56px' }} />
      <div style={{ position:'absolute', top:-200, left:'30%', transform:'translateX(-50%)', width:800, height:600, background:'radial-gradient(ellipse at center,rgba(6,182,212,0.1)0%,transparent 65%)', pointerEvents:'none', animation:'g1 14s ease-in-out infinite alternate' }} />

      <style>{`
        @keyframes g1{0%{transform:translateX(-50%) scale(1) translateY(0)}100%{transform:translateX(-50%) scale(1.15) translateY(40px)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeRight{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
        @keyframes pulse2{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.85)}}
        .h-l{opacity:0;animation:fadeUp .9s ease .1s both}
        .h-r{opacity:0;animation:fadeRight .9s ease .3s both}
        .h-s{opacity:0;animation:fadeUp .9s ease .5s both}
      `}</style>

      <div style={{ width:'100%', maxWidth:1200, display:'flex', gap:64, alignItems:'center', position:'relative', zIndex:2 }}>
        <div className="h-l" style={{ flex:'0 0 auto', maxWidth:520 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'5px 14px 5px 8px', borderRadius:99, border:'1px solid rgba(6,182,212,0.35)', background:'rgba(6,182,212,0.08)', backdropFilter:'blur(8px)', fontSize:12.5, color:'#67e8f9', marginBottom:28, fontFamily:"'Inter',sans-serif" }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'#22d3ee', animation:'pulse2 2s infinite' }} />
            ИИ-платформа для стоматологии
          </div>
          <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(40px,4.5vw,68px)', fontWeight:400, color:'#fff', lineHeight:1.02, letterSpacing:'-2.5px', marginBottom:24 }}>
            Клиника,<br />
            которая работает<br />
            <AnimatedWord />
          </h1>
          <p style={{ fontSize:17, color:'rgba(255,255,255,0.55)', lineHeight:1.7, marginBottom:40, maxWidth:460, fontFamily:"'Inter',sans-serif" }}>
            Elucire объединяет врача, администратора и директора в одной системе — от первого визита до отчёта о выручке.
          </p>
          <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:52 }}>
            <Link href="/login">
              <button style={{ height:54, padding:'0 32px', borderRadius:99, background:'linear-gradient(135deg,#06b6d4 0%,#6366f1 100%)', color:'#fff', border:'none', fontSize:15, fontWeight:500, cursor:'pointer', boxShadow:'0 8px 28px rgba(6,182,212,0.3)', fontFamily:"'Inter',sans-serif", transition:'all .2s', display:'flex', alignItems:'center', gap:8 }}
                onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(-2px)';(e.currentTarget as HTMLButtonElement).style.boxShadow='0 14px 36px rgba(6,182,212,0.45)'}}
                onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(0)';(e.currentTarget as HTMLButtonElement).style.boxShadow='0 8px 28px rgba(6,182,212,0.3)'}}
              >Начать бесплатно <span>→</span></button>
            </Link>
            <Link href="/login">
              <button style={{ height:54, padding:'0 28px', borderRadius:99, border:'1px solid rgba(255,255,255,0.14)', background:'rgba(255,255,255,0.04)', backdropFilter:'blur(10px)', color:'rgba(255,255,255,0.85)', fontSize:15, fontWeight:500, cursor:'pointer', fontFamily:"'Inter',sans-serif", transition:'all .2s' }}>Смотреть демо</button>
            </Link>
          </div>
          <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
            {['✓ 14 дней бесплатно','✓ Без карты','✓ Данные в безопасности'].map(t=>(
              <div key={t} style={{ fontSize:12.5, color:'rgba(255,255,255,0.35)', display:'flex', alignItems:'center', gap:4, fontFamily:"'Inter',sans-serif" }}>{t}</div>
            ))}
          </div>
        </div>
        <div className="h-r" style={{ flex:1, position:'relative' }}>
          <div style={{ position:'absolute', inset:-40, background:'radial-gradient(ellipse at center, rgba(6,182,212,0.1) 0%, transparent 70%)', pointerEvents:'none', borderRadius:32 }} />
          <MockDashboard />
          <div style={{ position:'absolute', bottom:-20, left:'50%', transform:'translateX(-50%)', display:'flex', alignItems:'center', gap:8, background:'rgba(4,13,26,0.85)', backdropFilter:'blur(16px)', border:'1px solid rgba(6,182,212,0.25)', borderRadius:99, padding:'8px 16px', whiteSpace:'nowrap' }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:'#10B981', animation:'pulse2 2s infinite' }} />
            <span style={{ fontSize:12.5, color:'rgba(255,255,255,0.75)', fontFamily:"'Inter',sans-serif" }}>Интерфейс обновляется в реальном времени</span>
          </div>
        </div>
      </div>

      <div className="h-s" style={{ display:'flex', marginTop:80, position:'relative', zIndex:2, borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:40, width:'100%', maxWidth:1200, justifyContent:'space-around' }}>
        {[['120+','клиник','#67e8f9'],['18 000+','приёмов в месяц','#fff'],['4.9 ★','оценка врачей','#fbbf24'],['−40%','времени на документы','#86efac'],['99.9%','uptime','#fff']].map(([v,l,c])=>(
          <div key={l} style={{ textAlign:'center' }}>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:500, color:c, letterSpacing:'-0.5px' }}>{v}</div>
            <div style={{ fontSize:12.5, color:'rgba(255,255,255,0.35)', marginTop:6, fontFamily:"'Inter',sans-serif" }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── Section: Roles (warm cream, asymmetric) ───────────────────
function Roles() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} id="roles" style={{
      padding:'140px 60px',
      background: `radial-gradient(circle at 80% 20%, ${C.warm} 0%, ${C.cream} 50%, ${C.sand} 100%)`,
      position:'relative', overflow:'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{ position:'absolute', top:80, left:'5%', width:300, height:300, background:'rgba(244,114,182,0.1)', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:80, right:'8%', width:400, height:400, background:'rgba(125,211,252,0.15)', borderRadius:'50%', filter:'blur(100px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
        {/* Asymmetric header */}
        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'end', marginBottom:80,
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition:'all .9s ease',
        }}>
          <div>
            <div style={{ display:'inline-block', padding:'6px 14px', borderRadius:99, background:'rgba(255,255,255,0.6)', backdropFilter:'blur(8px)', border:'1px solid rgba(0,0,0,0.06)', color:C.graphite, fontSize:12, fontWeight:500, marginBottom:24, fontFamily:"'Inter',sans-serif", letterSpacing:'0.4px', textTransform:'uppercase' }}>Для кого</div>
            <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(40px,4vw,64px)', fontWeight:400, color:C.ink, letterSpacing:'-1.5px', lineHeight:1.05 }}>
              Одна<br /><em style={{ fontStyle:'italic', color:'#0891b2' }}>система</em>,<br />три роли
            </h2>
          </div>
          <p style={{ fontSize:17, color:C.textMid, lineHeight:1.75, fontFamily:"'Inter',sans-serif", paddingBottom:20 }}>
            Каждый участник клиники видит именно то, что нужно его работе. Врач — пациентов, администратор — расписание, директор — деньги.
          </p>
        </div>

        {/* Asymmetric role cards */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:24, alignItems:'flex-start' }}>
          {[
            { title:'Врач', icon:'🦷', desc:'Личный кабинет с расписанием, пациентами и инструментами для приёма.',
              tags:['Мой день','Медкарта','Зубная формула','Снимки'], accent:'#0891b2', bg:'rgba(186,230,253,0.4)', offset:0 },
            { title:'Администратор', icon:'⚙', desc:'Управление расписанием, пациентами и финансами всей клиники в реальном времени.',
              tags:['Дашборд','Запись','Финансы','Склад','Поиск'], accent:'#7c3aed', bg:'rgba(221,214,254,0.4)', offset:30, featured:true },
            { title:'Директор', icon:'📊', desc:'Аналитика, прогнозы и KPI всей клиники с доступом к любым данным.',
              tags:['Отчёты','KPI','Прогнозы','Экспорт'], accent:'#059669', bg:'rgba(187,247,208,0.4)', offset:60 },
          ].map((r,i)=>(
            <div key={r.title} style={{
              padding:'36px 32px',
              borderRadius:24,
              background:'rgba(255,255,255,0.5)',
              backdropFilter:'blur(20px) saturate(180%)',
              WebkitBackdropFilter:'blur(20px) saturate(180%)',
              border:'1px solid rgba(255,255,255,0.6)',
              boxShadow: r.featured ? '0 24px 60px rgba(124,58,237,0.15)' : '0 12px 40px rgba(15,23,42,0.06)',
              marginTop: r.offset,
              transform: visible ? 'translateY(0)' : 'translateY(60px)',
              opacity: visible ? 1 : 0,
              transition: `all 0.8s ease ${0.1 + i * 0.15}s`,
              position:'relative',
            }}>
              {r.featured && (
                <div style={{ position:'absolute', top:-12, right:24, padding:'5px 14px', borderRadius:99, background:r.accent, color:'#fff', fontSize:11, fontWeight:500, fontFamily:"'Inter',sans-serif" }}>Популярная</div>
              )}
              <div style={{ width:60, height:60, borderRadius:18, background:r.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, marginBottom:24, border:'1px solid rgba(255,255,255,0.7)' }}>{r.icon}</div>
              <h3 style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:400, color:C.ink, marginBottom:12, letterSpacing:'-0.5px' }}>{r.title}</h3>
              <p style={{ fontSize:14.5, color:C.textMid, lineHeight:1.7, marginBottom:24, fontFamily:"'Inter',sans-serif" }}>{r.desc}</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
                {r.tags.map(t=>(
                  <span key={t} style={{ fontSize:12, padding:'5px 12px', borderRadius:99, background:'rgba(255,255,255,0.7)', color:r.accent, border:'1px solid rgba(0,0,0,0.04)', fontFamily:"'Inter',sans-serif", fontWeight:500 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section: Features (cool mint-sky, bento grid) ─────────────
function Features() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} id="features" style={{
      padding:'140px 60px',
      background:`linear-gradient(165deg, ${C.mint} 0%, ${C.sky} 50%, ${C.rose} 100%)`,
      position:'relative', overflow:'hidden',
    }}>
      <div style={{ position:'absolute', top:'10%', right:'-100px', width:500, height:500, background:'rgba(255,255,255,0.4)', borderRadius:'50%', filter:'blur(120px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
        <div style={{ textAlign:'center', marginBottom:80, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition:'all .9s ease' }}>
          <div style={{ display:'inline-block', padding:'6px 14px', borderRadius:99, background:'rgba(255,255,255,0.7)', backdropFilter:'blur(8px)', border:'1px solid rgba(0,0,0,0.05)', color:C.graphite, fontSize:12, fontWeight:500, marginBottom:24, fontFamily:"'Inter',sans-serif", letterSpacing:'0.4px', textTransform:'uppercase' }}>Функции</div>
          <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(40px,4vw,64px)', fontWeight:400, color:C.ink, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:20 }}>
            Всё что нужно — <em style={{ fontStyle:'italic', color:'#7c3aed' }}>в одном окне</em>
          </h2>
          <p style={{ fontSize:17, color:C.textMid, maxWidth:540, margin:'0 auto', lineHeight:1.7, fontFamily:"'Inter',sans-serif" }}>
            Без лишних вкладок и переключений. Elucire спроектирован вокруг реальной работы клиники.
          </p>
        </div>

        {/* Bento grid */}
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gridTemplateRows:'200px 200px 200px', gap:16 }}>
          {[
            { title:'Умное расписание', desc:'Таймлайн по врачам, автозаполнение, конфликты и SMS-напоминания.', icon:'🗓', area:'1 / 1 / 2 / 3', tilt:-1, bg:'rgba(255,255,255,0.55)' },
            { title:'AI-подсказки', desc:'Прогнозы и предупреждения.', icon:'✨', area:'1 / 3 / 2 / 4', tilt:1, bg:'rgba(196,181,253,0.5)' },
            { title:'Цифровая зубная карта', desc:'Интерактивная формула, статусы зубов, история лечения.', icon:'🦷', area:'2 / 1 / 3 / 2', tilt:1, bg:'rgba(186,230,253,0.55)' },
            { title:'Аналитика', desc:'Реальное время.', icon:'📈', area:'2 / 2 / 3 / 3', tilt:-0.5, bg:'rgba(187,247,208,0.55)' },
            { title:'Электронные медкарты', desc:'ГОСТ-совместимые записи.', icon:'📋', area:'2 / 3 / 3 / 4', tilt:0.5, bg:'rgba(254,215,170,0.5)' },
            { title:'Склад и материалы', desc:'Учёт, уведомления, заказы.', icon:'📦', area:'3 / 1 / 4 / 2', tilt:-0.5, bg:'rgba(255,228,230,0.55)' },
            { title:'Модульная архитектура', desc:'Подключайте только нужное. Платите только за используемое.', icon:'🔧', area:'3 / 2 / 4 / 4', tilt:1, bg:'rgba(255,255,255,0.6)' },
          ].map((f,i)=>(
            <div key={f.title} style={{
              gridArea:f.area, padding:'24px 28px', borderRadius:24,
              background:f.bg,
              backdropFilter:'blur(24px) saturate(180%)',
              WebkitBackdropFilter:'blur(24px) saturate(180%)',
              border:'1px solid rgba(255,255,255,0.6)',
              boxShadow:'0 12px 40px rgba(15,23,42,0.05)',
              opacity: visible ? 1 : 0,
              transform: visible ? `translateY(0) rotate(${f.tilt}deg)` : 'translateY(40px) rotate(0)',
              transition: `all 0.7s ease ${0.1 + i * 0.08}s`,
              display:'flex', flexDirection:'column', justifyContent:'space-between',
              cursor:'default',
            }}
            onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.transform=`translateY(-4px) rotate(${f.tilt}deg)`}}
            onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.transform=`translateY(0) rotate(${f.tilt}deg)`}}
            >
              <div style={{ fontSize:32 }}>{f.icon}</div>
              <div>
                <h3 style={{ fontFamily:"'Fraunces',serif", fontSize:20, fontWeight:500, color:C.ink, marginBottom:6, letterSpacing:'-0.3px' }}>{f.title}</h3>
                <p style={{ fontSize:13.5, color:C.textMid, lineHeight:1.6, fontFamily:"'Inter',sans-serif" }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section: Interface (off-white, full mockup) ───────────────
function Interface() {
  const { ref, visible } = useReveal()
  const [tab, setTab] = useState(0)
  const tabs = ['Администратор', 'Врач', 'Аналитика']
  return (
    <section ref={ref} id="interface" style={{
      padding:'140px 60px',
      background:'#faf9f7',
      position:'relative', overflow:'hidden',
    }}>
      <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:60, alignItems:'start', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition:'all .9s ease' }}>
          <div style={{ position:'sticky', top:120 }}>
            <div style={{ display:'inline-block', padding:'6px 14px', borderRadius:99, background:'rgba(0,0,0,0.04)', color:C.graphite, fontSize:12, fontWeight:500, marginBottom:24, fontFamily:"'Inter',sans-serif", letterSpacing:'0.4px', textTransform:'uppercase' }}>Интерфейс</div>
            <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(36px,3.5vw,52px)', fontWeight:400, color:C.ink, letterSpacing:'-1.2px', lineHeight:1.05, marginBottom:24 }}>
              Красиво.<br />Быстро.<br /><em style={{ fontStyle:'italic', color:'#dc2626' }}>Понятно.</em>
            </h2>
            <p style={{ fontSize:16, color:C.textMid, lineHeight:1.7, marginBottom:32, fontFamily:"'Inter',sans-serif" }}>
              Спроектировано для людей, которые проводят за экраном весь рабочий день.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {tabs.map((t,i)=>(
                <button key={t} onClick={()=>setTab(i)} style={{
                  padding:'12px 18px', borderRadius:14, border:'none',
                  background: tab===i ? C.ink : 'transparent',
                  color: tab===i ? '#fff' : C.graphite,
                  fontSize:14, fontWeight:500, cursor:'pointer', fontFamily:"'Inter',sans-serif",
                  textAlign:'left', transition:'all .25s',
                  display:'flex', alignItems:'center', justifyContent:'space-between',
                }}>
                  {t}
                  {tab===i && <span>→</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Big preview mockup */}
          <div style={{ borderRadius:20, overflow:'hidden', border:'1px solid rgba(0,0,0,0.06)', boxShadow:'0 24px 80px rgba(15,23,42,0.12)', background:'#fff', transform: visible ? 'translateY(0)' : 'translateY(60px)', opacity: visible ? 1 : 0, transition:'all 1s ease 0.2s' }}>
            <div style={{ height:36, background:'#f8f7f4', display:'flex', alignItems:'center', padding:'0 12px', gap:6, borderBottom:'1px solid rgba(0,0,0,0.05)' }}>
              {['#FF5F57','#FFBD2E','#28C840'].map((c,i)=> <div key={i} style={{ width:9, height:9, borderRadius:'50%', background:c }} />)}
            </div>
            <div style={{ display:'flex', height:480 }}>
              <div style={{ width:170, background:'#f8f7f4', borderRight:'1px solid rgba(0,0,0,0.05)', padding:'16px 12px', display:'flex', flexDirection:'column', gap:4 }}>
                <div style={{ padding:'4px 8px', display:'flex', alignItems:'center', gap:6, marginBottom:12 }}>
                  <div style={{ width:7, height:7, borderRadius:'50%', background:'#0891b2' }} />
                  <span style={{ fontFamily:"'Fraunces',serif", fontSize:13, fontWeight:500, color:C.ink, fontStyle:'italic' }}>Elucire</span>
                </div>
                {['Дашборд','Расписание','Пациенты','Медкарта','Финансы','Аналитика','Склад'].map((label,i)=>(
                  <div key={label} style={{ padding:'6px 10px', fontSize:12, color: i===0 ? C.ink : C.textDim, background: i===0 ? 'rgba(255,255,255,0.8)' : 'transparent', borderRadius:6, fontFamily:"'Inter',sans-serif", display:'flex', alignItems:'center', gap:7, fontWeight:i===0?500:400 }}>
                    <div style={{ width:11, height:11, borderRadius:3, background: i===0 ? '#0891b2' : 'rgba(0,0,0,0.15)' }} />
                    {label}
                  </div>
                ))}
              </div>
              <div style={{ flex:1, padding:18, overflow:'hidden' }}>
                <div style={{ fontFamily:"'Fraunces',serif", fontSize:16, fontWeight:500, color:C.ink, marginBottom:12 }}>Дашборд</div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8, marginBottom:14 }}>
                  {[['Приёмов','14','#0891b2'],['Выручка','124К ₽','#10B981'],['Новых','3','#7c3aed'],['Не пришли','1','#dc2626']].map(([l,v,c])=>(
                    <div key={l as string} style={{ background:'#fafaf8', borderRadius:8, padding:'10px 12px', border:'1px solid rgba(0,0,0,0.04)' }}>
                      <div style={{ fontSize:9.5, color:C.textDim, textTransform:'uppercase', letterSpacing:'0.4px', marginBottom:3 }}>{l}</div>
                      <div style={{ fontSize:18, fontWeight:600, color:c as string, fontFamily:"'Fraunces',serif" }}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background:'#fafaf8', borderRadius:8, padding:'12px 14px', border:'1px solid rgba(0,0,0,0.04)', marginBottom:10 }}>
                  <div style={{ fontSize:11, fontWeight:600, color:C.textMid, marginBottom:10 }}>Приёмы сегодня · 6 всего</div>
                  {[['09:00','Андреев С.','Чистка','#10B981','Завершён'],['10:30','Голубев И.','Удаление','#0891b2','Идёт'],['11:15','Дмитрова А.','Осмотр','#F59E0B','Ожидание'],['12:00','Ефимов П.','Протез','#7c3aed','Подтверждён']].map(([t,n,p,c,s])=>(
                    <div key={t} style={{ display:'flex', alignItems:'center', gap:9, padding:'5px 0', borderBottom:'1px solid rgba(0,0,0,0.03)' }}>
                      <div style={{ width:32, fontSize:10, color:C.textDim, fontFamily:"'JetBrains Mono',monospace" }}>{t}</div>
                      <div style={{ width:3, height:18, background:c, borderRadius:2 }} />
                      <div style={{ flex:1, fontSize:11.5, color:C.ink, fontFamily:"'Inter',sans-serif" }}>{n}</div>
                      <div style={{ fontSize:10, color:C.textDim }}>{p}</div>
                      <div style={{ fontSize:10, color:c, background:`${c}15`, padding:'2px 8px', borderRadius:99 }}>{s}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background:'#fafaf8', borderRadius:8, padding:'12px 14px', border:'1px solid rgba(0,0,0,0.04)' }}>
                  <div style={{ fontSize:11, fontWeight:600, color:C.textMid, marginBottom:8 }}>Выручка, неделя</div>
                  <div style={{ display:'flex', alignItems:'flex-end', gap:6, height:40 }}>
                    {[55,72,48,84,92,68,100].map((v,i)=>(
                      <div key={i} style={{ flex:1, height:`${v}%`, background:i===6?'#0891b2':'#cffafe', borderRadius:'3px 3px 0 0' }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Section: Stats counter strip (dark contrast) ──────────────
function StatsStrip() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} style={{
      padding:'100px 60px', background:C.ink, position:'relative', overflow:'hidden',
    }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(255,255,255,0.02)1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02)1px,transparent 1px)', backgroundSize:'60px 60px', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'30%', left:'20%', width:500, height:500, background:'rgba(8,145,178,0.15)', borderRadius:'50%', filter:'blur(120px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:60, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition:'all 1s ease' }}>
          {[
            { v:'120+', l:'клиник используют', sub:'в России и СНГ' },
            { v:'18 000', l:'приёмов в месяц', sub:'обрабатывается' },
            { v:'4.9★', l:'оценка пользователей', sub:'средняя по отзывам' },
            { v:'99.9%', l:'uptime', sub:'без перебоев' },
          ].map((s,i)=>(
            <div key={s.l} style={{ borderLeft:'1px solid rgba(255,255,255,0.1)', paddingLeft:24, opacity: visible ? 1 : 0, transition:`all 0.8s ease ${0.1 + i*0.1}s` }}>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:56, fontWeight:400, color:'#fff', letterSpacing:'-2px', lineHeight:1, marginBottom:8 }}>{s.v}</div>
              <div style={{ fontSize:14, color:'rgba(255,255,255,0.85)', fontFamily:"'Inter',sans-serif", fontWeight:500, marginBottom:4 }}>{s.l}</div>
              <div style={{ fontSize:12.5, color:'rgba(255,255,255,0.4)', fontFamily:"'Inter',sans-serif" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section: Pricing (peach/rose) ─────────────────────────────
function Pricing() {
  const { ref, visible } = useReveal()
  const plans = [
    { name:'Старт', price:'4 900', period:'в месяц · до 2 врачей', accent:'#0891b2', bg:'rgba(186,230,253,0.4)',
      features:['Расписание и запись','Медкарты пациентов','Базовая аналитика','Склад и материалы'], btn:'Начать бесплатно' },
    { name:'Клиника', price:'12 900', period:'в месяц · до 10 врачей', accent:'#7c3aed', bg:'rgba(221,214,254,0.5)', featured:true,
      features:['Всё из Старт','Кабинет врача','Финансовые отчёты','Прогнозы и AI-подсказки'], btn:'Выбрать план' },
    { name:'Сеть', price:'По запросу', period:'несколько филиалов', accent:'#059669', bg:'rgba(187,247,208,0.4)',
      features:['Всё из Клиника','Управление сетью','SLA 24/7','Интеграция с 1С'], btn:'Связаться' },
  ]
  return (
    <section ref={ref} id="pricing" style={{
      padding:'140px 60px',
      background:`linear-gradient(180deg, ${C.warm} 0%, #ffe8d6 50%, ${C.rose} 100%)`,
      position:'relative', overflow:'hidden',
    }}>
      <div style={{ position:'absolute', top:'10%', left:'10%', width:400, height:400, background:'rgba(252,165,165,0.2)', borderRadius:'50%', filter:'blur(100px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'10%', right:'10%', width:500, height:500, background:'rgba(196,181,253,0.2)', borderRadius:'50%', filter:'blur(120px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
        <div style={{ textAlign:'center', marginBottom:80, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition:'all .9s ease' }}>
          <div style={{ display:'inline-block', padding:'6px 14px', borderRadius:99, background:'rgba(255,255,255,0.6)', backdropFilter:'blur(8px)', border:'1px solid rgba(0,0,0,0.05)', color:C.graphite, fontSize:12, fontWeight:500, marginBottom:24, fontFamily:"'Inter',sans-serif", letterSpacing:'0.4px', textTransform:'uppercase' }}>Тарифы</div>
          <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(40px,4vw,64px)', fontWeight:400, color:C.ink, letterSpacing:'-1.5px', lineHeight:1.05, marginBottom:18 }}>
            Прозрачные <em style={{ fontStyle:'italic', color:'#dc2626' }}>цены</em>
          </h2>
          <p style={{ fontSize:17, color:C.textMid, fontFamily:"'Inter',sans-serif" }}>14 дней бесплатно. Без привязки карты.</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24, alignItems:'center' }}>
          {plans.map((p,i)=>(
            <div key={p.name} style={{
              padding:'40px 32px', borderRadius:28, position:'relative',
              background:'rgba(255,255,255,0.55)',
              backdropFilter:'blur(24px) saturate(180%)',
              WebkitBackdropFilter:'blur(24px) saturate(180%)',
              border: p.featured ? '2px solid rgba(124,58,237,0.4)' : '1px solid rgba(255,255,255,0.7)',
              boxShadow: p.featured ? '0 32px 70px rgba(124,58,237,0.18)' : '0 16px 50px rgba(15,23,42,0.06)',
              transform: visible ? `translateY(${p.featured ? -16 : 0}px) scale(${p.featured ? 1.02 : 1})` : 'translateY(60px)',
              opacity: visible ? 1 : 0,
              transition:`all 0.9s ease ${0.1 + i * 0.15}s`,
            }}>
              {p.featured && (
                <div style={{ position:'absolute', top:-14, left:'50%', transform:'translateX(-50%)', padding:'5px 16px', borderRadius:99, background:p.accent, color:'#fff', fontSize:11.5, fontWeight:500, fontFamily:"'Inter',sans-serif" }}>Популярный</div>
              )}
              <div style={{ width:48, height:48, borderRadius:14, background:p.bg, marginBottom:24, display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid rgba(255,255,255,0.6)', fontSize:22 }}>
                {p.name === 'Старт' ? '🌱' : p.name === 'Клиника' ? '⚡' : '🏢'}
              </div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:22, fontWeight:500, color:C.ink, marginBottom:14, letterSpacing:'-0.3px' }}>{p.name}</div>
              <div style={{ display:'flex', alignItems:'baseline', gap:6, marginBottom:6 }}>
                <span style={{ fontFamily:"'Fraunces',serif", fontSize:48, fontWeight:400, color:C.ink, letterSpacing:'-1.5px' }}>{p.price === 'По запросу' ? p.price : p.price}</span>
                {p.price !== 'По запросу' && <span style={{ fontSize:18, color:C.textMid }}>₽</span>}
              </div>
              <div style={{ fontSize:13, color:C.textDim, marginBottom:32, fontFamily:"'Inter',sans-serif" }}>{p.period}</div>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:12, marginBottom:32 }}>
                {p.features.map(f=>(
                  <li key={f} style={{ display:'flex', alignItems:'center', gap:10, fontSize:13.5, color:C.textMid, fontFamily:"'Inter',sans-serif" }}>
                    <div style={{ width:18, height:18, borderRadius:5, background:`${p.accent}18`, border:`1px solid ${p.accent}30`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke={p.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/login" style={{ textDecoration:'none' }}>
                <button style={{
                  width:'100%', height:50, borderRadius:99,
                  background: p.featured ? p.accent : 'rgba(255,255,255,0.7)',
                  color: p.featured ? '#fff' : C.ink,
                  border: p.featured ? 'none' : `1px solid rgba(0,0,0,0.08)`,
                  fontSize:14, fontWeight:500, cursor:'pointer',
                  fontFamily:"'Inter',sans-serif", transition:'all .2s',
                  boxShadow: p.featured ? `0 8px 24px ${p.accent}40` : 'none',
                }}
                onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(-2px)'}}
                onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(0)'}}
                >{p.btn} →</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section: Testimonials (sage green) ────────────────────────
function Testimonials() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} style={{
      padding:'140px 60px',
      background:`linear-gradient(165deg, #f0f9f0 0%, #e8f5e9 50%, #f1f8e9 100%)`,
      position:'relative', overflow:'hidden',
    }}>
      <div style={{ position:'absolute', top:'20%', left:'-10%', width:600, height:600, background:'rgba(187,247,208,0.4)', borderRadius:'50%', filter:'blur(120px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1100, margin:'0 auto', position:'relative' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:80, marginBottom:60, alignItems:'end', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition:'all .9s ease' }}>
          <div>
            <div style={{ display:'inline-block', padding:'6px 14px', borderRadius:99, background:'rgba(255,255,255,0.7)', backdropFilter:'blur(8px)', border:'1px solid rgba(0,0,0,0.05)', color:C.graphite, fontSize:12, fontWeight:500, marginBottom:24, fontFamily:"'Inter',sans-serif", letterSpacing:'0.4px', textTransform:'uppercase' }}>Отзывы</div>
            <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(36px,3.5vw,52px)', fontWeight:400, color:C.ink, letterSpacing:'-1.2px', lineHeight:1.05 }}>
              Что говорят<br /><em style={{ fontStyle:'italic', color:'#059669' }}>клиники</em>
            </h2>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:24 }}>
          {[
            { quote:'Перевели всю клинику на Elucire за неделю. Документы теперь занимают в 2 раза меньше времени.',
              name:'Анна Р.', role:'Главврач', clinic:'Стоматология «Дентал-Эстет»', tilt:-1.5 },
            { quote:'Аналитика показала, какие услуги реально приносят прибыль. Поменяли прайс — выручка выросла на 23%.',
              name:'Михаил К.', role:'Директор', clinic:'Сеть «Smile Pro»', tilt:1, featured:true },
            { quote:'Врачи в восторге от кабинета. Зубная карта прямо во время приёма — больше не нужно держать в голове.',
              name:'Елена С.', role:'Терапевт', clinic:'Клиника «Mira Dental»', tilt:0.5 },
          ].map((t,i)=>(
            <div key={i} style={{
              padding:'32px 28px', borderRadius:24,
              background: t.featured ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.55)',
              backdropFilter:'blur(20px) saturate(180%)',
              WebkitBackdropFilter:'blur(20px) saturate(180%)',
              border:'1px solid rgba(255,255,255,0.7)',
              boxShadow: t.featured ? '0 20px 60px rgba(5,150,105,0.15)' : '0 12px 40px rgba(15,23,42,0.06)',
              transform: visible ? `translateY(0) rotate(${t.tilt}deg)` : 'translateY(60px) rotate(0)',
              opacity: visible ? 1 : 0,
              transition:`all 0.8s ease ${0.1 + i*0.15}s`,
            }}>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:60, lineHeight:0.5, color:'#059669', marginBottom:20 }}>"</div>
              <p style={{ fontSize:15, color:C.ink, lineHeight:1.7, marginBottom:24, fontFamily:"'Inter',sans-serif" }}>{t.quote}</p>
              <div style={{ display:'flex', alignItems:'center', gap:12, paddingTop:20, borderTop:'1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ width:42, height:42, borderRadius:'50%', background:'rgba(187,247,208,0.6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:600, color:'#065f46', fontFamily:"'Inter',sans-serif" }}>
                  {t.name.split(' ').map(s=>s[0]).join('')}
                </div>
                <div>
                  <div style={{ fontSize:13.5, fontWeight:500, color:C.ink, fontFamily:"'Inter',sans-serif" }}>{t.name}</div>
                  <div style={{ fontSize:12, color:C.textDim, fontFamily:"'Inter',sans-serif" }}>{t.role} · {t.clinic}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Section: CTA (dark with three.js again) ──────────────────
function CTA() {
  const { ref, visible } = useReveal()
  return (
    <section ref={ref} style={{ padding:'140px 60px', background:C.bg, textAlign:'center', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(6,182,212,0.04)1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.04)1px,transparent 1px)', backgroundSize:'48px 48px', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:900, height:600, background:'radial-gradient(ellipse,rgba(6,182,212,0.18)0%,transparent 60%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'50%', left:'30%', transform:'translate(-50%,-50%)', width:500, height:500, background:'radial-gradient(ellipse,rgba(124,58,237,0.12)0%,transparent 65%)', pointerEvents:'none' }} />

      <div style={{ position:'relative', zIndex:1, maxWidth:780, margin:'0 auto', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition:'all 1s ease' }}>
        <div style={{ display:'inline-block', padding:'6px 14px', borderRadius:99, background:'rgba(6,182,212,0.1)', backdropFilter:'blur(10px)', border:'1px solid rgba(6,182,212,0.25)', color:'#67e8f9', fontSize:12, fontWeight:500, marginBottom:24, fontFamily:"'Inter',sans-serif", letterSpacing:'0.4px', textTransform:'uppercase' }}>Начните сегодня</div>
        <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:'clamp(48px,5vw,80px)', fontWeight:400, color:'#fff', letterSpacing:'-2.5px', marginBottom:24, lineHeight:1.02 }}>
          Готовы<br /><em style={{ fontStyle:'italic', backgroundImage:'linear-gradient(135deg,#67e8f9,#c084fc)', backgroundClip:'text', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', color:'transparent' }}>попробовать?</em>
        </h2>
        <p style={{ fontSize:18, color:'rgba(255,255,255,0.5)', marginBottom:48, fontFamily:"'Inter',sans-serif", lineHeight:1.6 }}>14 дней бесплатно. Настройка за 30 минут. Поддержка в любое время.</p>
        <Link href="/login">
          <button style={{ height:60, padding:'0 40px', borderRadius:99, background:'linear-gradient(135deg,#06b6d4 0%,#7c3aed 100%)', color:'#fff', border:'none', fontSize:16, fontWeight:500, cursor:'pointer', fontFamily:"'Inter',sans-serif", boxShadow:'0 16px 50px rgba(6,182,212,0.4)', transition:'all .2s', display:'inline-flex', alignItems:'center', gap:8 }}
            onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(-2px)';(e.currentTarget as HTMLButtonElement).style.boxShadow='0 24px 64px rgba(6,182,212,0.55)'}}
            onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.transform='translateY(0)';(e.currentTarget as HTMLButtonElement).style.boxShadow='0 16px 50px rgba(6,182,212,0.4)'}}
          >Получить доступ <span>→</span></button>
        </Link>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.25)', marginTop:24, fontFamily:"'Inter',sans-serif" }}>Без привязки карты · Отмена в один клик · Данные в безопасности</p>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background:'#020812', padding:'60px 60px 40px', borderTop:'1px solid rgba(255,255,255,0.05)', fontFamily:"'Inter',sans-serif" }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', maxWidth:1100, margin:'0 auto', marginBottom:48 }}>
        <div style={{ maxWidth:300 }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:14 }}>
            <div style={{ width:9, height:9, borderRadius:'50%', background:'#06b6d4', boxShadow:'0 0 10px #06b6d4' }} />
            <span style={{ fontFamily:"'Fraunces',serif", fontSize:22, fontWeight:500, color:'#fff', fontStyle:'italic' }}>Elucire</span>
          </div>
          <p style={{ fontSize:13.5, color:'rgba(255,255,255,0.3)', lineHeight:1.7 }}>Dental OS нового поколения. Объединяем команду клиники в одной системе.</p>
        </div>
        {[
          {title:'Продукт', links:['Возможности','Тарифы','Интеграции','Безопасность']},
          {title:'Компания', links:['О нас','Блог','Карьера','Контакты']},
          {title:'Поддержка', links:['Документация','Статус','Политика']},
        ].map(col=>(
          <div key={col.title}>
            <div style={{ fontSize:11.5, fontWeight:500, color:'rgba(255,255,255,0.45)', marginBottom:18, letterSpacing:'0.6px', textTransform:'uppercase' }}>{col.title}</div>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:11 }}>
              {col.links.map(l=>(
                <li key={l}><a href="#" style={{ fontSize:13.5, color:'rgba(255,255,255,0.35)', textDecoration:'none', transition:'color .2s' }}
                  onMouseEnter={e=>(e.currentTarget.style.color='#fff')}
                  onMouseLeave={e=>(e.currentTarget.style.color='rgba(255,255,255,0.35)')}
                >{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:24, display:'flex', justifyContent:'space-between', maxWidth:1100, margin:'0 auto' }}>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.2)' }}>© 2025 Elucire. Все права защищены.</div>
        <div style={{ fontSize:13, color:'rgba(255,255,255,0.2)' }}>Dental OS · Москва, Россия</div>
      </div>
    </footer>
  )
}

// ── Page ──────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div style={{ overflowX:'hidden', background:'#fff' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');
        html{scroll-behavior:smooth}
        *{box-sizing:border-box}
      `}</style>
      <Nav />
      <Hero />
      <Roles />
      <Features />
      <Interface />
      <StatsStrip />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}
