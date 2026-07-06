import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const STATS = [
  { n: 1284, label: 'Students helped' },
  { n: 312,  label: 'Concerns resolved' },
  { n: 58,   label: 'Events conducted' },
  { n: 190,  label: 'Volunteers' },
  { n: 24,   label: 'Clubs supported' },
  { n: 76,   label: 'Projects completed' },
]

const FEATURES = [
  { to:'/voice',     tag:'speak up',     title:'Student Voice',   desc:'Submit concerns or ideas. Track them from submitted → implemented.', color:'var(--terra)', emoji:'📣' },
  { to:'/incubator', tag:'pitch it',     title:'Idea Incubator',  desc:'Pitch an idea. The school votes. We build the winners with you.', color:'var(--gold)', emoji:'💡' },
  { to:'/gallery',   tag:'our moments',  title:'Gallery',         desc:'Every event, every milestone, every candid — searchable, beautiful.', color:'var(--green)', emoji:'📸' },
  { to:'/events',    tag:'what\'s on',   title:'Event Hub',       desc:'Upcoming events, RSVP, volunteer, countdown timers, live updates.', color:'var(--slate)', emoji:'🗓' },
]

function useCounter(target, active) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    const dur = 1600, start = performance.now()
    const tick = now => {
      const p = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.floor(eased * target))
      if (p < 1) requestAnimationFrame(tick)
      else setVal(target)
    }
    requestAnimationFrame(tick)
  }, [active, target])
  return val
}

function StatCell({ n, label, active }) {
  const val = useCounter(n, active)
  return (
    <div style={{
      background:'var(--surface)', padding:'36px 16px', textAlign:'center',
      flex: '1 1 120px',
    }}>
      <div style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.6rem,3vw,2.4rem)', color:'var(--gold)', fontWeight:600 }}>
        {val.toLocaleString()}
      </div>
      <div style={{ fontSize:'0.78rem', color:'var(--slate)', marginTop:8, lineHeight:1.4 }}>{label}</div>
    </div>
  )
}

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef()
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect() } }, { threshold: 0.15 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.8s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.8s cubic-bezier(.22,1,.36,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  )
}

export default function Home() {
  const [statsActive, setStatsActive] = useState(false)
  const statsRef = useRef()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsActive(true) }, { threshold: 0.3 })
    if (statsRef.current) io.observe(statsRef.current)
    return () => io.disconnect()
  }, [])

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        minHeight:'100vh', display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center',
        padding:'120px 32px 80px', textAlign:'center', position:'relative', overflow:'hidden',
      }}>
        <div style={{
          position:'absolute', top:'-5%', left:'50%', transform:'translateX(-50%)',
          width:700, height:500, pointerEvents:'none',
          background:'radial-gradient(ellipse at center, rgba(232,197,71,0.11) 0%, rgba(201,89,75,0.05) 40%, transparent 70%)',
          filter:'blur(40px)',
        }}/>

        <div style={{ fontFamily:'var(--font-hand)', fontSize:'1.4rem', color:'var(--gold)', marginBottom:18,
          opacity:0, animation:'fadeUp 0.8s ease forwards 0.1s' }}>
          ✦ run by students, for students
        </div>

        <h1 style={{ fontSize:'clamp(2.6rem,7vw,5.8rem)', maxWidth:'14ch',
          opacity:0, animation:'fadeUp 1s ease forwards 0.3s' }}>
          This is <em style={{ color:'var(--gold)', fontStyle:'italic', fontWeight:400 }}>your</em> school.
          <br />We're here to listen.
        </h1>

        <p style={{ marginTop:24, fontSize:'1.1rem', color:'var(--slate)', maxWidth:'44ch', lineHeight:1.65,
          opacity:0, animation:'fadeUp 1s ease forwards 0.5s' }}>
          The Council is where concerns get resolved, ideas get built, and every year gets documented — one sticky note at a time.
        </p>

        <div style={{ marginTop:40, display:'flex', gap:14, flexWrap:'wrap', justifyContent:'center',
          opacity:0, animation:'fadeUp 1s ease forwards 0.7s' }}>
          <Link to="/voice" style={{
            background:'var(--gold)', color:'var(--ink)', padding:'14px 28px', borderRadius:99,
            fontWeight:700, fontSize:'0.95rem', transition:'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseOver={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 12px 28px rgba(232,197,71,0.25)'}}
          onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}
          >Raise your voice →</Link>
          <Link to="/incubator" style={{
            border:'1px solid var(--line-bright)', color:'var(--paper)', padding:'14px 28px', borderRadius:99,
            fontWeight:500, fontSize:'0.95rem', transition:'background 0.25s ease',
          }}
          onMouseOver={e=>e.currentTarget.style.background='var(--surface)'}
          onMouseOut={e=>e.currentTarget.style.background='transparent'}
          >Pitch an idea</Link>
        </div>

        <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)',
          fontSize:'0.75rem', color:'var(--slate-dim)', display:'flex', flexDirection:'column',
          alignItems:'center', gap:8, opacity:0, animation:'fadeUp 1s ease forwards 1.1s' }}>
          <span>scroll</span>
          <span style={{ width:1, height:28, background:'linear-gradient(var(--slate-dim),transparent)', animation:'scrollPulse 2s ease infinite' }}/>
        </div>
      </section>

      {/* ── WHO WE ARE ── */}
      <section style={{ padding:'100px 48px', maxWidth:1100, margin:'0 auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1.1fr 0.9fr', gap:80, alignItems:'center' }}>
          <Reveal>
            <div style={{ fontFamily:'var(--font-hand)', color:'var(--terra)', fontSize:'1.3rem', marginBottom:14 }}>who we are</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>A council that actually shows up.</h2>
            <p style={{ color:'var(--slate)', fontSize:'1.05rem', lineHeight:1.75, marginTop:20 }}>
              We're 40-something students across every grade who got tired of suggestion boxes nobody opened. So we rebuilt the whole thing — concerns get tracked, projects get shipped, and every voice gets a reply.
            </p>
            <p style={{ color:'var(--slate)', fontSize:'1.05rem', lineHeight:1.75, marginTop:14 }}>
              No bureaucracy. No vanishing into a committee. Just a board, a plan, and people who follow through.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div style={{
              background:'var(--surface)', border:'1px solid var(--line)', borderRadius:20,
              padding:28, minHeight:360, position:'relative', overflow:'hidden',
            }}>
              {/* corkboard glow */}
              <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 30% 40%, rgba(232,197,71,0.06), transparent 60%)', pointerEvents:'none' }}/>
              {[
                { text:'we read every submission.', top:18, left:18, rot:-4, bg:'var(--gold)', color:'var(--ink)' },
                { text:'est. 2019', top:55, right:24, rot:6, bg:'var(--paper)', color:'var(--ink)', small:true },
                { text:'42 members,\n1 mission', bottom:80, left:50, rot:3, bg:'var(--terra)', color:'var(--paper)' },
              ].map((n,i) => (
                <div key={i} style={{
                  position:'absolute', top:n.top, bottom:n.bottom, left:n.left, right:n.right,
                  background:n.bg, color:n.color, fontFamily:'var(--font-hand)', fontWeight:600,
                  fontSize: n.small ? '0.95rem' : '1.05rem',
                  padding:'12px 14px', width:n.small?'auto':152,
                  transform:`rotate(${n.rot}deg)`,
                  boxShadow:'0 12px 24px rgba(0,0,0,0.4)', borderRadius:2,
                  whiteSpace:'pre-line',
                }}>
                  {/* pin */}
                  <div style={{ position:'absolute', top:-7, left:'50%', transform:'translateX(-50%)', width:12, height:12, borderRadius:'50%', background:'#b33', boxShadow:'0 2px 4px rgba(0,0,0,0.4)' }}/>
                  {n.text}
                </div>
              ))}
              {/* polaroid bottom right */}
              <div style={{
                position:'absolute', bottom:22, right:18, width:130,
                background:'var(--paper)', padding:'8px 8px 28px', transform:'rotate(-6deg)',
                boxShadow:'0 14px 28px rgba(0,0,0,0.5)',
              }}>
                <div style={{ aspectRatio:'4/3', background:'linear-gradient(135deg, #2a2733, #15141a)' }}/>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── BELIEF ── */}
      <section style={{ padding:'80px 24px', textAlign:'center' }}>
        <Reveal>
          <div style={{ display:'inline-block', background:'rgba(232,197,71,0.12)', color:'var(--gold)',
            fontFamily:'var(--font-hand)', fontSize:'1.2rem', padding:'4px 16px', transform:'rotate(-2deg)', marginBottom:24 }}>
            our north star
          </div>
          <h2 style={{ fontSize:'clamp(1.8rem,4vw,3.2rem)', maxWidth:'24ch', margin:'0 auto', fontWeight:400, fontStyle:'italic', lineHeight:1.25 }}>
            We believe a school works best when{' '}
            <span style={{ fontStyle:'normal', fontWeight:600, background:'linear-gradient(180deg,transparent 62%,rgba(232,197,71,0.3) 62%)' }}>
              every student
            </span>{' '}
            has a hand in shaping it.
          </h2>
        </Reveal>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding:'40px 48px 100px', maxWidth:1100, margin:'0 auto' }}>
        <Reveal>
          <div style={{ fontFamily:'var(--font-hand)', color:'var(--terra)', fontSize:'1.3rem', marginBottom:12 }}>our impact</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.8rem)', marginBottom:36 }}>A year, counted honestly.</h2>
        </Reveal>
        <div ref={statsRef} style={{
          display:'flex', flexWrap:'wrap',
          border:'1px solid var(--line)', borderRadius:16, overflow:'hidden',
          gap:1, background:'var(--line)',
        }}>
          {STATS.map((s,i) => <StatCell key={i} {...s} active={statsActive} />)}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding:'40px 48px 120px', maxWidth:1100, margin:'0 auto' }}>
        <Reveal>
          <div style={{ fontFamily:'var(--font-hand)', color:'var(--terra)', fontSize:'1.3rem', marginBottom:12 }}>explore</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.8rem)', marginBottom:40 }}>Four corners worth exploring.</h2>
        </Reveal>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:20 }}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.to} delay={i * 0.08}>
              <Link to={f.to} style={{
                display:'block', background:'var(--surface)', border:'1px solid var(--line)',
                borderRadius:18, padding:'28px 24px', minHeight:200,
                transition:'transform 0.35s cubic-bezier(.22,1,.36,1), border-color 0.3s ease',
                position:'relative', overflow:'hidden',
              }}
              onMouseOver={e=>{e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.borderColor=f.color+'55'}}
              onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.borderColor='var(--line)'}}
              >
                <div style={{ position:'absolute', inset:0, background:`radial-gradient(circle at 70% 20%, ${f.color}18, transparent 65%)`, pointerEvents:'none', transition:'opacity 0.4s', borderRadius:18 }}/>
                <div style={{ fontFamily:'var(--font-hand)', fontSize:'1.05rem', color:f.color, marginBottom:6 }}>{f.emoji} {f.tag}</div>
                <h3 style={{ fontSize:'1.3rem', marginBottom:10 }}>{f.title}</h3>
                <p style={{ fontSize:'0.88rem', color:'var(--slate)', lineHeight:1.6 }}>{f.desc}</p>
                <div style={{ marginTop:18, fontSize:'0.82rem', fontWeight:600, color:f.color, display:'flex', alignItems:'center', gap:4 }}>
                  Open →
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding:'100px 24px 140px', textAlign:'center' }}>
        <Reveal>
          <div style={{ display:'inline-block', background:'var(--paper)', color:'var(--ink)',
            fontFamily:'var(--font-hand)', fontSize:'1.2rem', padding:'5px 18px',
            transform:'rotate(-3deg)', marginBottom:28, boxShadow:'0 8px 20px rgba(0,0,0,0.3)' }}>
            psst — this means you
          </div>
          <h2 style={{ fontSize:'clamp(2.2rem,5.5vw,4.2rem)', maxWidth:'16ch', margin:'0 auto' }}>
            Your school. Your <em style={{ color:'var(--gold)', fontStyle:'italic', fontWeight:400 }}>say</em>.
          </h2>
          <div style={{ marginTop:42, display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <button style={{
              background:'var(--gold)', color:'var(--ink)', padding:'15px 32px', borderRadius:99,
              fontWeight:700, fontSize:'1rem', transition:'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseOver={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 12px 28px rgba(232,197,71,0.25)'}}
            onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}
            >Create your account →</button>
          </div>
        </Reveal>
      </section>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes scrollPulse { 0%,100%{opacity:0.3} 50%{opacity:1} }
        @media (max-width: 860px) {
          section > div[style*="grid-template-columns: 1.1fr"] { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </div>
  )
}
