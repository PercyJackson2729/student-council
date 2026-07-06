import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './styles/globals.css'

import Home         from './pages/Home'
import IdeaIncubator from './pages/IdeaIncubator'
import StudentVoice  from './pages/StudentVoice'
import Gallery       from './pages/Gallery'
import EventHub      from './pages/EventHub'

// ─── nav items ────────────────────────────────────────────────────────────────
const NAV = [
  { to: '/',         label: 'Home',           hand: 'home',     emoji: '🏠' },
  { to: '/voice',    label: 'Student Voice',  hand: 'speak up', emoji: '📣' },
  { to: '/incubator',label: 'Idea Incubator', hand: 'pitch it', emoji: '💡' },
  { to: '/gallery',  label: 'Gallery',        hand: 'our world',emoji: '📸' },
  { to: '/events',   label: 'Event Hub',      hand: 'what\'s on',emoji: '🗓' },
]

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ open, onClose }) {
  const location = useLocation()

  useEffect(() => { onClose() }, [location.pathname])

  return (
    <>
      {/* backdrop on mobile */}
      {open && <div onClick={onClose} style={{
        position:'fixed',inset:0,background:'rgba(0,0,0,0.6)',zIndex:49,
        backdropFilter:'blur(4px)'
      }}/>}

      <aside style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: 'var(--sidebar-w)',
        background: 'var(--surface)',
        borderRight: '1px solid var(--line)',
        display: 'flex', flexDirection: 'column',
        zIndex: 50,
        transform: open ? 'translateX(0)' : undefined,
        transition: 'transform 0.35s cubic-bezier(.22,1,.36,1)',
      }}
      className="sidebar"
      >
        {/* logo */}
        <div style={{ padding: '28px 24px 22px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, display:'flex', alignItems:'center', gap: 8 }}>
            <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--gold)', display:'inline-block' }}/>
            The Council
          </div>
          <div style={{ fontFamily:'var(--font-hand)', color:'var(--slate)', fontSize:'1rem', marginTop:4 }}>
            by students, for students
          </div>
        </div>

        {/* nav tabs — notebook divider look */}
        <nav style={{ flex:1, padding:'16px 12px', display:'flex', flexDirection:'column', gap:4, overflowY:'auto' }}>
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px',
                borderRadius: 'var(--r-md)',
                background: isActive ? 'var(--surface-3)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--gold)' : '3px solid transparent',
                transition: 'all 0.2s ease',
                position: 'relative',
              })}
            >
              {({ isActive }) => (
                <>
                  <span style={{ fontSize:'1.1rem', lineHeight:1 }}>{item.emoji}</span>
                  <div>
                    <div style={{
                      fontSize:'0.88rem', fontWeight: isActive ? 600 : 400,
                      color: isActive ? 'var(--paper)' : 'var(--slate)',
                      transition: 'color 0.2s',
                    }}>{item.label}</div>
                    <div style={{
                      fontFamily:'var(--font-hand)', fontSize:'0.8rem',
                      color: isActive ? 'var(--gold)' : 'var(--slate-dim)',
                      marginTop:1,
                    }}>{item.hand}</div>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* sign in CTA */}
        <div style={{ padding:'18px 16px', borderTop:'1px solid var(--line)' }}>
          <button style={{
            width:'100%', background:'var(--gold)', color:'var(--ink)',
            padding:'11px 0', borderRadius:99, fontWeight:700, fontSize:'0.88rem',
            transition:'opacity 0.2s',
          }}
          onMouseOver={e=>e.currentTarget.style.opacity='0.85'}
          onMouseOut={e=>e.currentTarget.style.opacity='1'}
          >
            Sign in →
          </button>
          <p style={{ fontSize:'0.72rem', color:'var(--slate-dim)', textAlign:'center', marginTop:8 }}>
            Create account to vote &amp; submit
          </p>
        </div>
      </aside>
    </>
  )
}

// ─── Top bar (mobile) ────────────────────────────────────────────────────────
function TopBar({ onMenuClick }) {
  return (
    <header style={{
      position:'fixed', top:0, left:0, right:0, zIndex:48,
      height:56, display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'0 18px',
      background:'rgba(10,10,12,0.85)', backdropFilter:'blur(16px)',
      borderBottom:'1px solid var(--line)',
    }}
    className="topbar"
    >
      <button onClick={onMenuClick} style={{ color:'var(--paper)', fontSize:'1.4rem', lineHeight:1 }}>☰</button>
      <div style={{ fontFamily:'var(--font-display)', fontSize:'1.15rem', fontWeight:600 }}>
        <span style={{ width:6,height:6,borderRadius:'50%',background:'var(--gold)',display:'inline-block',marginRight:7 }}/>
        The Council
      </div>
      <button style={{ background:'var(--gold)', color:'var(--ink)', padding:'6px 14px', borderRadius:99, fontSize:'0.8rem', fontWeight:700 }}>
        Sign in
      </button>
    </header>
  )
}

// ─── Layout ───────────────────────────────────────────────────────────────────
function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      <style>{`
        .sidebar { transform: none; }
        @media (max-width: 900px) {
          .sidebar { transform: ${menuOpen ? 'translateX(0)' : 'translateX(-100%)'}; }
          .topbar { display: flex !important; }
          .main-content { margin-left: 0 !important; padding-top: 56px !important; }
        }
        @media (min-width: 901px) {
          .topbar { display: none !important; }
        }
      `}</style>

      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <TopBar onMenuClick={() => setMenuOpen(true)} />

      <main className="main-content" style={{
        marginLeft: 'var(--sidebar-w)',
        flex: 1,
        minWidth: 0,
      }}>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/voice"     element={<StudentVoice />} />
          <Route path="/incubator" element={<IdeaIncubator />} />
          <Route path="/gallery"   element={<Gallery />} />
          <Route path="/events"    element={<EventHub />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
