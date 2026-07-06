import { useState } from 'react'

const COLLECTIONS = ['All', 'Events', 'Sports', 'Competitions', 'Student Council', 'Festivals', 'Volunteering']

// Deterministic color blocks to simulate photo diversity
const PALETTES = [
  ['#2a2438','#3d3450'],['#1a2a1a','#2d3d2d'],['#2a1a1a','#3d2a2a'],
  ['#1a1a2a','#2a2a3d'],['#2a2a1a','#3d3d2a'],['#1a2a2a','#2a3d3d'],
  ['#251a2a','#382a3d'],['#2a1a20','#3d2a30'],['#1a251a','#2a382a'],
]

const ITEMS = [
  { id:1, title:'Annual Sports Day', collection:'Sports', span:'tall', p:[0,1], caption:'Track finals 2025' },
  { id:2, title:'Science Exhibition', collection:'Competitions', span:'wide', p:[1,0], caption:'Best project award' },
  { id:3, title:'Cultural Fest', collection:'Festivals', span:'', p:[2,1], caption:'Dance showcase' },
  { id:4, title:'Tree Plantation Drive', collection:'Volunteering', span:'', p:[3,0], caption:'100 trees, one morning' },
  { id:5, title:'Student Council Meeting', collection:'Student Council', span:'', p:[4,1], caption:'Quarterly review' },
  { id:6, title:'Annual Day', collection:'Events', span:'tall', p:[5,0], caption:'Main stage performance' },
  { id:7, title:'Basketball Finals', collection:'Sports', span:'', p:[6,1], caption:'We won 🏆' },
  { id:8, title:'Debate Championship', collection:'Competitions', span:'wide', p:[7,0], caption:'Best speaker award' },
  { id:9, title:'Diwali Celebration', collection:'Festivals', span:'', p:[8,1], caption:'Art corridor' },
  { id:10, title:'Blood Donation Camp', collection:'Volunteering', span:'', p:[0,0], caption:'42 donors' },
  { id:11, title:'Farewell 2025', collection:'Events', span:'wide', p:[1,1], caption:'Goodbye batch ❤️' },
  { id:12, title:'Robotics Club Demo', collection:'Competitions', span:'', p:[2,0], caption:'Line follower bot' },
  { id:13, title:'Yoga Day', collection:'Events', span:'', p:[3,1], caption:'Sunrise session' },
  { id:14, title:'Council Elections', collection:'Student Council', span:'tall', p:[4,0], caption:'Your vote counted' },
  { id:15, title:'Football Match', collection:'Sports', span:'', p:[5,1], caption:'Quarter finals' },
  { id:16, title:'Art Exhibition', collection:'Festivals', span:'wide', p:[6,0], caption:'60+ student works' },
]

function PhotoBlock({ item, onClick }) {
  const [hov, setHov] = useState(false)
  const [g1, g2] = PALETTES[item.p[0]]
  const g3 = PALETTES[item.p[1]][0]

  return (
    <div
      onClick={() => onClick(item)}
      onMouseOver={() => setHov(true)}
      onMouseOut={() => setHov(false)}
      style={{
        position:'relative', borderRadius:12, overflow:'hidden', cursor:'pointer',
        gridRow: item.span==='tall' ? 'span 2' : 'span 1',
        gridColumn: item.span==='wide' ? 'span 2' : 'span 1',
        aspectRatio: item.span==='' ? '1' : undefined,
        background: `linear-gradient(135deg, ${g1}, ${g2}, ${g3})`,
        transition:'transform 0.35s cubic-bezier(.22,1,.36,1)',
        transform: hov ? 'scale(1.02)' : 'scale(1)',
      }}>

      {/* simulated photo texture */}
      <div style={{ position:'absolute',inset:0, background:'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.06), transparent 60%)', pointerEvents:'none' }}/>

      {/* overlay on hover */}
      <div style={{
        position:'absolute',inset:0, background:'rgba(10,10,12,0.55)',
        opacity: hov ? 1 : 0, transition:'opacity 0.3s ease',
        display:'flex',flexDirection:'column',justifyContent:'flex-end', padding:18,
      }}>
        <div style={{ fontFamily:'var(--font-hand)', fontSize:'1.2rem', color:'var(--gold)', marginBottom:4 }}>{item.caption}</div>
        <div style={{ fontSize:'0.85rem', color:'var(--paper)', fontWeight:500 }}>{item.title}</div>
        <div style={{ fontSize:'0.72rem', color:'var(--paper-dim)', marginTop:3 }}>{item.collection}</div>
      </div>

      {/* collection badge */}
      <div style={{ position:'absolute',top:12,left:12, background:'rgba(10,10,12,0.55)', backdropFilter:'blur(8px)', color:'var(--paper)', fontSize:'0.68rem', fontWeight:600, padding:'3px 10px', borderRadius:99, letterSpacing:'0.04em', opacity: hov ? 0 : 1, transition:'opacity 0.25s' }}>
        {item.collection}
      </div>
    </div>
  )
}

function Lightbox({ item, onClose }) {
  if (!item) return null
  const [g1, g2] = PALETTES[item.p[0]]
  const g3 = PALETTES[item.p[1]][0]

  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.9)',backdropFilter:'blur(12px)',zIndex:300,display:'flex',alignItems:'center',justifyContent:'center',padding:24 }}
    onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{ maxWidth:800, width:'100%', position:'relative' }}>
        <button onClick={onClose} style={{ position:'absolute',top:-40,right:0,background:'rgba(255,255,255,0.1)',color:'var(--paper)',width:34,height:34,borderRadius:'50%',fontSize:'1.1rem',cursor:'pointer',border:'none' }}>✕</button>
        <div style={{ aspectRatio:'16/10', background:`linear-gradient(135deg, ${g1}, ${g2}, ${g3})`, borderRadius:16, position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute',inset:0,background:'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.06), transparent 60%)' }}/>
        </div>
        <div style={{ marginTop:18, display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:20 }}>
          <div>
            <h3 style={{ fontSize:'1.4rem', marginBottom:6 }}>{item.title}</h3>
            <div style={{ fontFamily:'var(--font-hand)', color:'var(--gold)', fontSize:'1.1rem' }}>{item.caption}</div>
          </div>
          <span style={{ background:'var(--surface)', border:'1px solid var(--line)', color:'var(--slate)', fontSize:'0.8rem', padding:'6px 14px', borderRadius:99, whiteSpace:'nowrap' }}>{item.collection}</span>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const shown = active === 'All' ? ITEMS : ITEMS.filter(i => i.collection === active)

  return (
    <div style={{ padding:'80px 48px 120px', maxWidth:1200, margin:'0 auto' }}>

      {/* header */}
      <div style={{ marginBottom:48 }}>
        <div style={{ fontFamily:'var(--font-hand)', color:'var(--gold)', fontSize:'1.3rem', marginBottom:12 }}>our moments</div>
        <h1 style={{ fontSize:'clamp(2rem,5vw,3.6rem)', marginBottom:14 }}>
          The <em style={{ color:'var(--gold)', fontStyle:'italic', fontWeight:400 }}>Gallery.</em>
        </h1>
        <p style={{ color:'var(--slate)', fontSize:'1.05rem', maxWidth:'50ch', lineHeight:1.65 }}>
          Every event, every win, every quiet moment worth remembering — all here, searchable, always growing.
        </p>
      </div>

      {/* collection filters */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:36 }}>
        {COLLECTIONS.map(c => (
          <button key={c} onClick={() => setActive(c)} style={{
            background: active===c ? 'var(--gold)' : 'var(--surface)',
            color: active===c ? 'var(--ink)' : 'var(--slate)',
            border:`1px solid ${active===c ? 'var(--gold)' : 'var(--line)'}`,
            padding:'8px 18px', borderRadius:99, fontSize:'0.85rem', fontWeight: active===c ? 700 : 400, cursor:'pointer', transition:'all 0.2s',
          }}>{c}</button>
        ))}
      </div>

      {/* masonry-ish grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(4, 1fr)',
        gridAutoRows:'200px',
        gap:14,
      }}>
        {shown.map(item => (
          <PhotoBlock key={item.id} item={item} onClick={setLightbox} />
        ))}
      </div>

      {shown.length === 0 && (
        <div style={{ textAlign:'center', padding:'80px 0', color:'var(--slate)' }}>
          <div style={{ fontSize:'2rem', marginBottom:14 }}>📷</div>
          <p>No photos in this collection yet.</p>
        </div>
      )}

      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
