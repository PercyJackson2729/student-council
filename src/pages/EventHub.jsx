import { useState, useEffect } from 'react'

const now = new Date()
const d = (offset) => new Date(now.getTime() + offset * 86400000)

const EVENTS = [
  { id:1, title:'Annual Sports Day', date:d(3), time:'8:00 AM', venue:'Main Ground', cat:'Sports', desc:'Track and field, team games, and the much-awaited relay race finals. Cheer for your house.', volunteers:12, spots:8, rsvp:false, highlight:true, emoji:'🏃' },
  { id:2, title:'Science & Innovation Fair', date:d(7), time:'10:00 AM', venue:'Science Block', cat:'Academics', desc:'80+ student projects across physics, biology, coding, and engineering. Open to all.', volunteers:6, spots:6, rsvp:false, highlight:false, emoji:'🔬' },
  { id:3, title:'Cultural Extravaganza', date:d(14), time:'5:00 PM', venue:'Auditorium', cat:'Cultural', desc:'Two hours of dance, music, drama, and art installations from 12 student groups.', volunteers:20, spots:5, rsvp:false, highlight:true, emoji:'🎭' },
  { id:4, title:'Debate & MUN', date:d(10), time:'9:00 AM', venue:'Seminar Hall', cat:'Academics', desc:'Model United Nations and inter-school debate. Register teams before the 5th.', volunteers:4, spots:10, rsvp:false, highlight:false, emoji:'🗣' },
  { id:5, title:'Tree Plantation Drive', date:d(5), time:'7:00 AM', venue:'School Garden', cat:'Volunteering', desc:'Planting 150 native trees across campus. Bring gloves. Breakfast provided.', volunteers:8, spots:22, rsvp:false, highlight:false, emoji:'🌱' },
  { id:6, title:'Freshers\' Welcome', date:d(18), time:'11:00 AM', venue:'Main Hall', cat:'Events', desc:'Annual welcome for the incoming batch. Senior acts, surprises, and lunch together.', volunteers:15, spots:0, rsvp:false, highlight:false, emoji:'🎉' },
]

const CAT_COLORS = { Sports:'var(--terra)', Academics:'var(--gold)', Cultural:'var(--green)', Volunteering:'var(--green)', Events:'var(--slate)' }

function pad(n) { return String(n).padStart(2,'0') }

function Countdown({ date }) {
  const [left, setLeft] = useState({})

  useEffect(() => {
    const calc = () => {
      const diff = date - new Date()
      if (diff <= 0) return setLeft({ d:0,h:0,m:0,s:0 })
      setLeft({ d:Math.floor(diff/86400000), h:Math.floor((diff%86400000)/3600000), m:Math.floor((diff%3600000)/60000), s:Math.floor((diff%60000)/1000) })
    }
    calc()
    const t = setInterval(calc, 1000)
    return () => clearInterval(t)
  }, [date])

  return (
    <div style={{ display:'flex', gap:10, alignItems:'center' }}>
      {[['d','days'],['h','hrs'],['m','min'],['s','sec']].map(([k,l]) => (
        <div key={k} style={{ textAlign:'center' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', fontWeight:600, color:'var(--gold)', fontVariantNumeric:'tabular-nums', lineHeight:1 }}>{pad(left[k]??0)}</div>
          <div style={{ fontSize:'0.62rem', color:'var(--slate-dim)', marginTop:3 }}>{l}</div>
        </div>
      ))}
    </div>
  )
}

function EventCard({ event, onRsvp, onVolunteer }) {
  const color = CAT_COLORS[event.cat] || 'var(--slate)'
  const dateStr = event.date.toLocaleDateString('en-IN', { weekday:'short', month:'short', day:'numeric' })

  return (
    <div style={{
      background:'var(--surface)', border:`1px solid ${event.highlight ? 'rgba(232,197,71,0.3)' : 'var(--line)'}`,
      borderRadius:18, overflow:'hidden',
      transition:'transform 0.35s cubic-bezier(.22,1,.36,1)',
    }}
    onMouseOver={e=>e.currentTarget.style.transform='translateY(-5px)'}
    onMouseOut={e=>e.currentTarget.style.transform=''}>

      {/* top bar */}
      <div style={{ padding:'22px 22px 0', display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12 }}>
        <div>
          <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:10, flexWrap:'wrap' }}>
            <span style={{ fontSize:'0.7rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em', padding:'3px 10px', borderRadius:99, background:`${color}18`, color }}>{event.cat}</span>
            {event.highlight && <span style={{ fontSize:'0.7rem',fontWeight:700, padding:'3px 10px', borderRadius:99, background:'rgba(232,197,71,0.12)', color:'var(--gold)' }}>★ Featured</span>}
          </div>
          <h3 style={{ fontSize:'1.15rem', fontWeight:500, lineHeight:1.3 }}>{event.emoji} {event.title}</h3>
        </div>
        <div style={{ textAlign:'right', flexShrink:0 }}>
          <div style={{ fontSize:'0.85rem', fontWeight:600, color:'var(--paper)' }}>{dateStr}</div>
          <div style={{ fontSize:'0.78rem', color:'var(--slate)', marginTop:2 }}>{event.time}</div>
        </div>
      </div>

      <div style={{ padding:'14px 22px' }}>
        <p style={{ fontSize:'0.85rem', color:'var(--slate)', lineHeight:1.6, marginBottom:16 }}>{event.desc}</p>

        {/* venue */}
        <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.78rem', color:'var(--slate-dim)', marginBottom:16 }}>
          <span>📍</span> {event.venue}
        </div>

        {/* countdown */}
        <div style={{ background:'var(--surface-2)', borderRadius:12, padding:'14px 16px', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
          <div style={{ fontFamily:'var(--font-hand)', color:'var(--slate)', fontSize:'0.95rem' }}>starts in</div>
          <Countdown date={event.date} />
        </div>

        {/* actions */}
        <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
          <button onClick={() => onRsvp(event.id)} style={{
            flex:1, padding:'10px 0', borderRadius:99, fontWeight:700, fontSize:'0.88rem', cursor:'pointer',
            background: event.rsvp ? 'var(--green)' : 'var(--gold)',
            color: 'var(--ink)',
            border:'none', transition:'opacity 0.2s, transform 0.2s',
          }}
          onMouseOver={e=>e.currentTarget.style.opacity='0.85'}
          onMouseOut={e=>e.currentTarget.style.opacity='1'}>
            {event.rsvp ? '✓ Going' : 'RSVP →'}
          </button>

          {event.spots > 0 && (
            <button onClick={() => onVolunteer(event.id)} style={{
              padding:'10px 16px', borderRadius:99, fontWeight:600, fontSize:'0.88rem', cursor:'pointer',
              background:'var(--surface-2)', color:'var(--paper)', border:'1px solid var(--line)',
              transition:'border-color 0.2s',
            }}
            onMouseOver={e=>e.currentTarget.style.borderColor='var(--slate)'}
            onMouseOut={e=>e.currentTarget.style.borderColor='var(--line)'}>
              Volunteer ({event.spots} left)
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function EventHub() {
  const [events, setEvents] = useState(EVENTS)
  const [filter, setFilter] = useState('All')

  const rsvp = id => setEvents(prev => prev.map(e => e.id===id ? {...e, rsvp:!e.rsvp} : e))
  const volunteer = id => setEvents(prev => prev.map(e => e.id===id && e.spots>0 ? {...e, spots:e.spots-1, volunteers:e.volunteers+1} : e))

  const cats = ['All', ...new Set(EVENTS.map(e=>e.cat))]
  const shown = filter==='All' ? events : events.filter(e=>e.cat===filter)

  const nextFeatured = events.find(e=>e.highlight)

  return (
    <div style={{ padding:'80px 48px 120px', maxWidth:1100, margin:'0 auto' }}>

      {/* header */}
      <div style={{ marginBottom:50 }}>
        <div style={{ fontFamily:'var(--font-hand)', color:'var(--gold)', fontSize:'1.3rem', marginBottom:12 }}>what's on</div>
        <h1 style={{ fontSize:'clamp(2rem,5vw,3.6rem)', marginBottom:14 }}>
          Event <em style={{ color:'var(--gold)', fontStyle:'italic', fontWeight:400 }}>Hub.</em>
        </h1>
        <p style={{ color:'var(--slate)', fontSize:'1.05rem', maxWidth:'50ch', lineHeight:1.65 }}>
          Everything happening at school — RSVP, volunteer, and never miss a moment.
        </p>
      </div>

      {/* hero event banner */}
      {nextFeatured && (
        <div style={{
          background:'var(--surface)', border:'1px solid rgba(232,197,71,0.3)', borderRadius:20,
          padding:'32px 36px', marginBottom:48, position:'relative', overflow:'hidden',
          display:'grid', gridTemplateColumns:'1fr auto', gap:32, alignItems:'center',
        }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 80% 50%, rgba(232,197,71,0.07), transparent 60%)', pointerEvents:'none' }}/>
          <div>
            <div style={{ fontFamily:'var(--font-hand)', color:'var(--gold)', fontSize:'1.15rem', marginBottom:10 }}>★ Featured event</div>
            <h2 style={{ fontSize:'clamp(1.5rem,3vw,2.2rem)', marginBottom:8 }}>{nextFeatured.emoji} {nextFeatured.title}</h2>
            <p style={{ color:'var(--slate)', fontSize:'0.95rem', marginBottom:16, maxWidth:'46ch', lineHeight:1.6 }}>{nextFeatured.desc}</p>
            <div style={{ fontSize:'0.88rem', color:'var(--slate-dim)' }}>
              📅 {nextFeatured.date.toLocaleDateString('en-IN',{weekday:'long',month:'long',day:'numeric'})} · {nextFeatured.time} · {nextFeatured.venue}
            </div>
          </div>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontFamily:'var(--font-hand)', color:'var(--slate)', fontSize:'0.95rem', marginBottom:10 }}>starts in</div>
            <Countdown date={nextFeatured.date} />
            <button onClick={() => rsvp(nextFeatured.id)} style={{
              marginTop:16, background: nextFeatured.rsvp ? 'var(--green)' : 'var(--gold)', color:'var(--ink)',
              padding:'11px 24px', borderRadius:99, fontWeight:700, fontSize:'0.9rem', cursor:'pointer', border:'none',
            }}>
              {nextFeatured.rsvp ? '✓ You\'re in!' : 'RSVP now →'}
            </button>
          </div>
        </div>
      )}

      {/* filters */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:30 }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{
            background: filter===c ? 'var(--paper)' : 'var(--surface)',
            color: filter===c ? 'var(--ink)' : 'var(--slate)',
            border:`1px solid ${filter===c?'var(--paper)':'var(--line)'}`,
            padding:'7px 16px', borderRadius:99, fontSize:'0.82rem', fontWeight: filter===c?600:400, cursor:'pointer', transition:'all 0.2s',
          }}>{c}</button>
        ))}
      </div>

      {/* grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:22 }}>
        {shown.map(e => (
          <EventCard key={e.id} event={e} onRsvp={rsvp} onVolunteer={volunteer} />
        ))}
      </div>
    </div>
  )
}
