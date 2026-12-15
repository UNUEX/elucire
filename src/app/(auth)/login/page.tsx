'use client'

import { useState, useEffect, useRef } from 'react'
import { useAuth } from '@/lib/auth-context'
import type { UserRole } from '@/lib/auth-context'

const DEMO_ACCOUNTS = [
  { email:'admin@clinic.ru',    password:'demo', role:'admin' as UserRole,    label:'Администратор', icon:'⚙', desc:'Управление клиникой', accent:'#7c3aed', bg:'rgba(221,214,254,0.5)' },
  { email:'doctor@clinic.ru',   password:'demo', role:'doctor' as UserRole,   label:'Врач',           icon:'🦷', desc:'Кабинет врача',        accent:'#0891b2', bg:'rgba(186,230,253,0.5)' },
  { email:'director@clinic.ru', password:'demo', role:'director' as UserRole, label:'Директор',       icon:'📊', desc:'Аналитика и KPI',     accent:'#059669', bg:'rgba(187,247,208,0.5)' },
]

// Animated gradient blob component
function GradientBlob({ delay = 0, size = 500, color = 'rgba(6,182,212,0.4)', top = '20%', left = '20%' }) {
  return (
    <div style={{
      position:'absolute', top, left, width:size, height:size, borderRadius:'50%',
      background: color, filter:'blur(100px)', pointerEvents:'none',
      animation: `blobMove ${15 + delay * 2}s ease-in-out infinite alternate`,
      animationDelay: `${delay}s`,
    }} />
  )
}

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'demo' | 'manual'>('demo')
  const [mounted, setMounted] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setIsLoading(true)
    try { await login(email, password, selectedRole) }
    catch (err) { setError((err as Error).message) }
    finally { setIsLoading(false) }
  }

  const handleDemoLogin = async (account: typeof DEMO_ACCOUNTS[0]) => {
    setError(''); setIsLoading(true)
    try { await login(account.email, account.password, account.role) }
    catch (err) { setError((err as Error).message) }
    finally { setIsLoading(false) }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes blobMove{0%{transform:translate(0,0) scale(1)}100%{transform:translate(60px,-60px) scale(1.15)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:0.6}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        .lr{min-height:100vh;background:linear-gradient(135deg,#fef9f3 0%,#ffe8d6 25%,#ffd6e0 50%,#dbeafe 75%,#d1fae5 100%);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font-family:'Inter',sans-serif;padding:24px}
        .grid-overlay{position:fixed;inset:0;background-image:linear-gradient(rgba(255,255,255,0.3)1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.3)1px,transparent 1px);background-size:48px 48px;pointer-events:none;mask-image:radial-gradient(ellipse at center, transparent 30%, black 90%);-webkit-mask-image:radial-gradient(ellipse at center, transparent 30%, black 90%)}
        .container{display:flex;width:100%;max-width:1100px;background:rgba(255,255,255,0.4);backdrop-filter:blur(40px) saturate(180%);-webkit-backdrop-filter:blur(40px) saturate(180%);border:1px solid rgba(255,255,255,0.6);border-radius:32px;overflow:hidden;box-shadow:0 32px 100px rgba(15,23,42,0.12);position:relative;z-index:1;animation:fadeIn 1s ease}
        .left{flex:1;padding:60px 56px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(165deg,rgba(15,22,40,0.9) 0%,rgba(30,30,60,0.85) 100%);position:relative;overflow:hidden}
        .right{flex:1;padding:56px 52px;display:flex;flex-direction:column;justify-content:center;position:relative}
        .brand-row{display:flex;align-items:center;gap:10px;margin-bottom:20px}
        .brand-dot{width:10px;height:10px;border-radius:50%;background:#06b6d4;box-shadow:0 0 16px rgba(6,182,212,0.8);animation:pulse 2s ease-in-out infinite}
        .brand-name{font-family:'Fraunces',serif;font-size:24px;font-weight:500;color:#fff;letter-spacing:-0.4px;font-style:italic}
        .badge{display:inline-flex;align-items:center;gap:7px;padding:5px 13px 5px 8px;border-radius:99px;border:1px solid rgba(103,232,249,0.3);background:rgba(6,182,212,0.1);backdrop-filter:blur(8px);font-size:11.5px;color:#67e8f9;margin-bottom:32px;font-family:'Inter',sans-serif;font-weight:500;align-self:flex-start}
        .left-h1{font-family:'Fraunces',serif;font-size:clamp(36px,4vw,52px);font-weight:400;color:#fff;line-height:1.05;letter-spacing:-1.5px;margin-bottom:20px}
        .left-h1 em{font-style:italic;background:linear-gradient(135deg,#67e8f9 0%,#c084fc 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .left-p{font-size:15.5px;color:rgba(255,255,255,0.55);line-height:1.7;max-width:340px;margin-bottom:40px;font-family:'Inter',sans-serif}
        .feat-list{display:flex;flex-direction:column;gap:14px}
        .feat-item{display:flex;align-items:center;gap:12px;font-size:13.5px;color:rgba(255,255,255,0.65);font-family:'Inter',sans-serif}
        .feat-check{width:22px;height:22px;border-radius:6px;background:rgba(6,182,212,0.15);border:1px solid rgba(6,182,212,0.3);display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .stats-row{display:flex;gap:28px;margin-top:auto;padding-top:32px;border-top:1px solid rgba(255,255,255,0.08)}
        .stat-item{display:flex;flex-direction:column;gap:2px}
        .stat-v{font-family:'Fraunces',serif;font-size:22px;font-weight:500;color:#fff;letter-spacing:-0.4px}
        .stat-l{font-size:11.5px;color:rgba(255,255,255,0.4);font-family:'Inter',sans-serif}
        .right-title{font-family:'Fraunces',serif;font-size:32px;font-weight:400;color:#0a1628;letter-spacing:-0.8px;margin-bottom:8px;line-height:1.1}
        .right-title em{font-style:italic;color:#7c3aed}
        .right-sub{font-size:14.5px;color:#475569;margin-bottom:32px;font-family:'Inter',sans-serif;line-height:1.6}
        .tabs{display:flex;background:rgba(0,0,0,0.04);border-radius:14px;padding:4px;margin-bottom:24px;gap:4px}
        .tab{flex:1;height:38px;border:none;border-radius:10px;font-size:13.5px;font-weight:500;cursor:pointer;transition:all .2s;font-family:'Inter',sans-serif}
        .tab.active{background:#fff;color:#0a1628;box-shadow:0 2px 8px rgba(15,23,42,0.06)}
        .tab.inactive{background:transparent;color:#64748b}
        .role-card{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,0.7);backdrop-filter:blur(12px);border:1px solid rgba(0,0,0,0.06);cursor:pointer;transition:all .25s;width:100%;text-align:left;font-family:'Inter',sans-serif}
        .role-card:hover{background:rgba(255,255,255,0.95);transform:translateX(6px) translateY(-2px);box-shadow:0 12px 32px rgba(15,23,42,0.08);border-color:rgba(0,0,0,0.1)}
        .role-card:disabled{opacity:0.6;cursor:not-allowed;transform:none}
        .role-icon{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;border:1px solid rgba(0,0,0,0.04)}
        .input-field{width:100%;height:50px;background:rgba(255,255,255,0.7);border:1px solid rgba(0,0,0,0.08);border-radius:14px;padding:0 18px;font-size:14px;color:#0a1628;font-family:'Inter',sans-serif;outline:none;transition:all .2s;box-sizing:border-box;font-weight:400}
        .input-field::placeholder{color:#94a3b8}
        .input-field:focus{border-color:rgba(124,58,237,0.4);background:#fff;box-shadow:0 0 0 4px rgba(124,58,237,0.08)}
        .submit-btn{width:100%;height:54px;background:linear-gradient(135deg,#0a1628 0%,#1e293b 100%);border:none;border-radius:99px;color:#fff;font-size:14.5px;font-weight:500;cursor:pointer;font-family:'Inter',sans-serif;position:relative;overflow:hidden;transition:all .25s;box-shadow:0 8px 24px rgba(10,22,40,0.2)}
        .submit-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 14px 36px rgba(10,22,40,0.3)}
        .submit-btn:disabled{opacity:0.6;cursor:not-allowed}
        .role-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
        .role-sel{padding:11px 8px;border-radius:12px;border:1px solid rgba(0,0,0,0.08);background:rgba(255,255,255,0.7);color:#475569;font-size:12.5px;font-weight:500;cursor:pointer;transition:all .2s;font-family:'Inter',sans-serif;text-align:center}
        .role-sel.active{border-color:rgba(124,58,237,0.5);background:rgba(196,181,253,0.4);color:#7c3aed}
        .label{display:block;font-size:11.5px;font-weight:500;color:#475569;margin-bottom:8px;letter-spacing:0.5px;text-transform:uppercase;font-family:'Inter',sans-serif}
        .err{padding:12px 14px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);border-radius:12px;color:#dc2626;font-size:13px;margin-bottom:16px;font-family:'Inter',sans-serif}
        .sp{width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,0.3);border-top-color:#fff;animation:spin .7s linear infinite;display:inline-block;vertical-align:middle;margin-right:8px}
        .info-pill{margin-top:8px;padding:11px 14px;background:rgba(6,182,212,0.06);border:1px solid rgba(6,182,212,0.15);border-radius:12px;display:flex;align-items:center;gap:8px;font-family:'Inter',sans-serif}
        .footer-text{margin-top:28px;text-align:center;font-size:12px;color:#64748b;font-family:'Inter',sans-serif}
      `}</style>

      <div className="lr">
        <GradientBlob delay={0} size={500} color="rgba(124,58,237,0.3)"  top="-100px" left="60%" />
        <GradientBlob delay={3} size={600} color="rgba(6,182,212,0.25)"  top="40%"   left="-100px" />
        <GradientBlob delay={5} size={400} color="rgba(244,114,182,0.25)" top="60%"  left="60%" />
        <GradientBlob delay={2} size={350} color="rgba(16,185,129,0.2)"  top="10%"  left="20%" />
        <div className="grid-overlay" />

        <div className="container">
          {/* Left: dark with brand */}
          <div className="left">
            {/* Decorative dots pattern */}
            <div style={{
              position:'absolute', inset:0,
              background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(103,232,249,0.15) 0%, transparent 40%)`,
              pointerEvents:'none', transition:'background 0.3s ease',
            }} />

            <div style={{ position:'relative' }}>
              <div className="brand-row">
                <div className="brand-dot" />
                <span className="brand-name">Elucire</span>
              </div>

              <div className="badge">
                <div style={{ width:6, height:6, borderRadius:'50%', background:'#22d3ee' }} />
                ИИ-платформа для стоматологии
              </div>

              <h1 className="left-h1">
                Клиника,<br />
                которая<br />
                <em>думает</em><br />
                вместе с вами
              </h1>

              <p className="left-p">
                Объединяем врача, администратора и директора в одной системе. От первого визита до отчёта о выручке.
              </p>

              <div className="feat-list">
                {[
                  'Умное расписание',
                  'Цифровая зубная карта',
                  'Аналитика в реальном времени',
                  'Кабинет врача с уведомлениями',
                ].map((text, i) => (
                  <div key={text} className="feat-item" style={{ animation:`fadeUp 0.6s ease ${0.2 + i * 0.1}s both` }}>
                    <div className="feat-check">
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <path d="M2 5.5l2.5 2.5L9 2.5" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-row">
              {[['120+','клиник'],['4.9★','рейтинг'],['−40%','документов']].map(([v,l])=>(
                <div key={l} className="stat-item">
                  <div className="stat-v">{v}</div>
                  <div className="stat-l">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: light auth form */}
          <div className="right">
            <div style={{ marginBottom:32, animation:'fadeUp 0.6s ease both' }}>
              <h2 className="right-title">Добро <em>пожаловать</em></h2>
              <p className="right-sub">Выберите роль для быстрого входа в систему</p>
            </div>

            <div className="tabs">
              <button className={`tab ${activeTab==='demo'?'active':'inactive'}`} onClick={()=>setActiveTab('demo')}>Быстрый вход</button>
              <button className={`tab ${activeTab==='manual'?'active':'inactive'}`} onClick={()=>setActiveTab('manual')}>По email</button>
            </div>

            {error && <div className="err">{error}</div>}

            {activeTab === 'demo' && (
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {DEMO_ACCOUNTS.map((account, i) => (
                  <button
                    key={account.role}
                    className="role-card"
                    onClick={() => !isLoading && handleDemoLogin(account)}
                    disabled={isLoading}
                    style={{ animation:`fadeUp 0.5s ease ${0.1 + i * 0.08}s both` }}
                  >
                    <div className="role-icon" style={{ background: account.bg }}>{account.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14.5, fontWeight:500, color:'#0a1628', marginBottom:2, fontFamily:"'Inter',sans-serif" }}>{account.label}</div>
                      <div style={{ fontSize:12.5, color:'#64748b' }}>{account.desc}</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink:0, opacity:0.4 }}>
                      <path d="M4 8h8M9 5l3 3-3 3" stroke="#0a1628" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                ))}

                <div className="info-pill">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" stroke="#0891b2" strokeWidth="1.3"/>
                    <path d="M7 4v3.5l2 1" stroke="#0891b2" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontSize:12, color:'#475569' }}>
                    Демо · пароль: <code style={{ fontFamily:"'JetBrains Mono',monospace", color:'#0891b2', background:'rgba(6,182,212,0.08)', padding:'1px 6px', borderRadius:4 }}>demo</code>
                  </span>
                </div>

                {isLoading && (
                  <div style={{ textAlign:'center', padding:'12px 0', fontSize:13, color:'#64748b' }}>
                    <span className="sp" style={{ borderColor:'rgba(0,0,0,0.15)', borderTopColor:'#0a1628' }} />
                    Вход в систему...
                  </div>
                )}
              </div>
            )}

            {activeTab === 'manual' && (
              <form onSubmit={handleLogin} style={{ display:'flex', flexDirection:'column', gap:18 }}>
                <div>
                  <label className="label">Email</label>
                  <input className="input-field" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@clinic.ru" disabled={isLoading} />
                </div>
                <div>
                  <label className="label">Пароль</label>
                  <input className="input-field" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="demo" disabled={isLoading} />
                </div>
                <div>
                  <label className="label">Роль</label>
                  <div className="role-grid">
                    {[{role:'admin' as UserRole,label:'Админ'},{role:'doctor' as UserRole,label:'Врач'},{role:'director' as UserRole,label:'Директор'}].map(r => (
                      <button key={r.role} type="button" onClick={()=>setSelectedRole(r.role)} className={`role-sel ${selectedRole===r.role?'active':''}`}>{r.label}</button>
                    ))}
                  </div>
                </div>
                <button type="submit" className="submit-btn" disabled={isLoading}>
                  <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
                    {isLoading && <span className="sp" />}
                    {isLoading ? 'Вход...' : 'Войти →'}
                  </span>
                </button>
              </form>
            )}

            <div className="footer-text">© 2025 Elucire · Dental OS</div>
          </div>
        </div>
      </div>
    </>
  )
}
