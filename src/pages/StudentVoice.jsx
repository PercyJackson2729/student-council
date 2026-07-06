import { useState } from 'react'

const STATUS_STEPS = ['Submitted', 'Under Review', 'Meeting Scheduled', 'Approved', 'Implemented']

const STATUS_COLORS = {
  'Submitted':        { bg:'rgba(139,147,166,0.15)', color:'var(--slate)' },
  'Under Review':     { bg:'rgba(232,197,71,0.15)',  color:'var(--gold)' },
  'Meeting Scheduled':{ bg:'rgba(201,89,75,0.15)',   color:'var(--terra)' },
  'Approved':         { bg:'rgba(111,169,138,0.15)', color:'var(--green)' },
  'Implemented':      { bg:'rgba(111,169,138,0.28)', color:'var(--green)' },
}

const SEED_CONCERNS = [
  { id:1, title:'More vegetarian options in the cafeteria', body:'At least 30% of students are vegetarian or vegan but the options are extremely limited. A rotating weekly menu would help.', cat:'facilities', status:'Implemented', anon:false, author:'Meera P.', days:34, upvotes:89, upvoted:false },
  { id:2, title:'Fix the broken water fountains in Block C', body:'Three fountains on the third floor have been broken for two months. Students have to go all the way to Block A.', cat:'maintenance', status:'Approved', anon:false, author:'Rohan S.', days:12, upvotes:54, upvoted:false },
  { id:3, title:'Extend library hours during exam week', body:'Library closes at 5pm but many students stay for late study sessions. Even extending by one hour would help significantly.', cat:'academics', status:'Meeting Scheduled', anon:false, author:'Anon', days:7, upvotes:112, upvoted:false },
  { id:4, title:'Better ventilation in the science labs', body:'Labs get extremely hot in the afternoon, making it hard to focus. The fans haven\'t worked since last year.', cat:'facilities', status:'Under Review', anon:true, author:'Anonymous', days:3, upvotes:47, upvoted:false },
  { id:5, title:'Shorter assembly periods on Mondays', body:'45-minute assemblies eat into first period. 20 minutes would cover everything that needs to be said.', cat:'schedule', status:'Submitted', anon:false, author:'Dev K.', days:1, upvotes:31, upvoted:false },
  { id:6, title:'Mental health counsellor on campus', body:'We have one counsellor for 800 students. More dedicated mental health support is urgently needed.', cat:'wellbeing', status:'Under Review', anon:true, author:'Anonymous', days:5, upvotes:203, upvoted:false },
]

const CATS = { facilities:'Facilities', maintenance:'Maintenance', academics:'Academics', schedule:'Schedule', wellbeing:'Wellbeing', safety:'Safety', other:'Other' }

function StatusPill({ status }) {
  const s = STATUS_COLORS[status] || STATUS_COLORS['Submitted']
  return (
    <span style={{ background:s.bg, color:s.color, fontSize:'0.7rem', fontWeight:700, padding:'4px 10px', borderRadius:99, whiteSpace:'nowrap' }}>
      {status}
    </span>
  )
}

function StatusTrack({ status }) {
  const idx = STATUS_STEPS.indexOf(status)
  return (
    <div style={{ display:'flex', alignItems:'center', gap:0, marginTop:14 }}>
      {STATUS_STEPS.map((step, i) => {
        const done = i <= idx
        const active = i === idx
        return (
          <div key={step} style={{ display:'flex', alignItems:'center', flex: i < STATUS_STEPS.length - 1 ? 1 : 'none' }}>
            <div title={step} style={{
              width: active ? 12 : 8, height: active ? 12 : 8,
              borderRadius:'50%', flexShrink:0,
              background: done ? 'var(--green)' : 'var(--surface-3)',
              border: active ? '2px solid var(--green)' : 'none',
              transition:'all 0.3s',
            }}/>
            {i < STATUS_STEPS.length - 1 && (
              <div style={{ flex:1, height:2, background: i < idx ? 'var(--green)' : 'var(--surface-3)', transition:'background 0.4s', margin:'0 3px' }}/>
            )}
          </div>
        )
      })}
    </div>
  )
}

function ConcernCard({ concern, onUpvote }) {
  return (
    <div style={{
      background:'var(--surface)', border:'1px solid var(--line)', borderRadius:16, padding:'22px 22px',
      transition:'transform 0.3s cubic-bezier(.22,1,.36,1), border-color 0.25s',
    }}
    onMouseOver={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.borderColor='var(--line-bright)'}}
    onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.borderColor='var(--line)'}}>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12, marginBottom:12 }}>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          <span style={{ fontSize:'0.7rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.05em', padding:'3px 10px', borderRadius:99, background:'var(--surface-2)', color:'var(--slate)' }}>
            {CATS[concern.cat] || concern.cat}
          </span>
          <StatusPill status={concern.status} />
        </div>
        <button onClick={() => onUpvote(concern.id)} style={{
          display:'flex', alignItems:'center', gap:5,
          background: concern.upvoted ? 'var(--terra)' : 'var(--surface-2)',
          color: concern.upvoted ? 'var(--paper)' : 'var(--slate)',
          border: `1px solid ${concern.upvoted ? 'var(--terra)' : 'var(--line)'}`,
          padding:'5px 12px', borderRadius:99, fontSize:'0.8rem', fontWeight:600, cursor:'pointer',
          transition:'all 0.2s', flexShrink:0,
        }}>
          <span>♥</span> <span>{concern.upvotes}</span>
        </button>
      </div>

      <h3 style={{ fontSize:'1.05rem', fontWeight:500, marginBottom:8, lineHeight:1.35 }}>{concern.title}</h3>
      <p style={{ fontSize:'0.85rem', color:'var(--slate)', lineHeight:1.6 }}>{concern.body}</p>

      <StatusTrack status={concern.status} />

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12, paddingTop:10, borderTop:'1px solid var(--line)' }}>
        <div style={{ fontSize:'0.75rem', color:'var(--slate-dim)', display:'flex', alignItems:'center', gap:7 }}>
          {!concern.anon && <span style={{ width:18, height:18, borderRadius:'50%', background:'linear-gradient(135deg,var(--terra),var(--gold))', display:'inline-block' }}/>}
          {concern.author} · {concern.days}d ago
        </div>
        <span style={{ fontSize:'0.7rem', color:'var(--slate-dim)' }}>{STATUS_STEPS.indexOf(concern.status)+1} of {STATUS_STEPS.length}</span>
      </div>
    </div>
  )
}

function SubmitModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState({ title:'', body:'', cat:'facilities', anon:false })
  const [done, setDone] = useState(false)
  const set = (k,v) => setForm(f => ({ ...f, [k]:v }))

  const submit = () => {
    if (!form.title.trim() || !form.body.trim()) return
    onSubmit(form)
    setDone(true)
  }
  const close = () => { onClose(); setTimeout(() => { setDone(false); setForm({ title:'', body:'', cat:'facilities', anon:false }) }, 300) }

  const inp = { width:'100%', background:'var(--surface-2)', border:'1px solid var(--line)', color:'var(--paper)', padding:'11px 13px', borderRadius:10, fontSize:'0.9rem', fontFamily:'var(--font-body)', outline:'none' }

  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.65)',backdropFilter:'blur(6px)',zIndex:200,display:'flex',alignItems:'center',justifyContent:'center',padding:24, opacity:open?1:0, pointerEvents:open?'all':'none', transition:'opacity 0.3s' }}
    onClick={e=>{ if(e.target===e.currentTarget) close() }}>
      <div style={{ background:'var(--surface)',border:'1px solid var(--line)',borderRadius:20,maxWidth:520,width:'100%',padding:36,position:'relative', transform:open?'translateY(0) scale(1)':'translateY(20px) scale(0.97)', transition:'transform 0.35s cubic-bezier(.22,1,.36,1)', maxHeight:'90vh', overflowY:'auto' }}>
        <button onClick={close} style={{ position:'absolute',top:18,right:18,background:'var(--surface-2)',color:'var(--slate)',width:30,height:30,borderRadius:'50%',fontSize:'1rem',cursor:'pointer',border:'none' }}>✕</button>

        {!done ? (<>
          <div style={{ display:'inline-block', background:'var(--terra)', color:'var(--paper)', fontFamily:'var(--font-hand)', fontSize:'1.1rem', padding:'4px 14px', transform:'rotate(-2deg)', marginBottom:18 }}>your voice</div>
          <h2 style={{ fontSize:'1.6rem', marginBottom:8 }}>Submit a concern</h2>
          <p style={{ color:'var(--slate)', fontSize:'0.88rem', marginBottom:24, lineHeight:1.5 }}>We track every submission until it's resolved. You'll get a status update when anything changes.</p>

          <div style={{ marginBottom:16 }}>
            <label style={{ display:'block', fontSize:'0.82rem', color:'var(--slate)', marginBottom:7, fontWeight:500 }}>Title</label>
            <input style={inp} value={form.title} onChange={e=>set('title',e.target.value)} placeholder="Brief summary of the concern" onFocus={e=>e.target.style.borderColor='var(--terra)'} onBlur={e=>e.target.style.borderColor='var(--line)'}/>
          </div>
          <div style={{ marginBottom:16 }}>
            <label style={{ display:'block', fontSize:'0.82rem', color:'var(--slate)', marginBottom:7, fontWeight:500 }}>Category</label>
            <select style={inp} value={form.cat} onChange={e=>set('cat',e.target.value)}>
              {Object.entries(CATS).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div style={{ marginBottom:16 }}>
            <label style={{ display:'block', fontSize:'0.82rem', color:'var(--slate)', marginBottom:7, fontWeight:500 }}>Details</label>
            <textarea style={{...inp, minHeight:100, resize:'vertical'}} value={form.body} onChange={e=>set('body',e.target.value)} placeholder="Describe the issue — the more specific, the faster we can act." onFocus={e=>e.target.style.borderColor='var(--terra)'} onBlur={e=>e.target.style.borderColor='var(--line)'}/>
          </div>

          {/* anonymous toggle */}
          <div style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px', background:'var(--surface-2)', borderRadius:10, marginBottom:24 }}>
            <div onClick={() => set('anon', !form.anon)} style={{
              width:42, height:24, borderRadius:99, background: form.anon ? 'var(--terra)' : 'var(--surface-3)',
              position:'relative', cursor:'pointer', transition:'background 0.25s', flexShrink:0,
            }}>
              <div style={{ position:'absolute', top:3, left: form.anon ? 21 : 3, width:18, height:18, borderRadius:'50%', background:'var(--paper)', transition:'left 0.25s cubic-bezier(.22,1,.36,1)' }}/>
            </div>
            <div>
              <div style={{ fontSize:'0.88rem', fontWeight:600 }}>Submit anonymously</div>
              <div style={{ fontSize:'0.75rem', color:'var(--slate-dim)' }}>Your name won't appear. The council can still reply via the platform.</div>
            </div>
          </div>

          <div style={{ display:'flex', gap:12 }}>
            <button onClick={close} style={{ border:'1px solid var(--line)',color:'var(--paper)',padding:'12px 20px',borderRadius:99,fontWeight:600,fontSize:'0.88rem',background:'none',cursor:'pointer' }}>Cancel</button>
            <button onClick={submit} style={{ flex:1,background:'var(--terra)',color:'var(--paper)',padding:'12px 0',borderRadius:99,fontWeight:700,fontSize:'0.9rem',cursor:'pointer',transition:'opacity 0.2s' }}
            onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
              Submit concern →
            </button>
          </div>
        </>) : (
          <div style={{ textAlign:'center', padding:'20px 0' }}>
            <div style={{ fontSize:'2.4rem', marginBottom:14 }}>📬</div>
            <h2 style={{ fontSize:'1.6rem', marginBottom:10 }}>Received.</h2>
            <p style={{ color:'var(--slate)', fontSize:'0.9rem', lineHeight:1.6 }}>We'll review it and update the status here. If you have an account, you'll get a notification when anything changes.</p>
            <button onClick={close} style={{ marginTop:28,background:'var(--terra)',color:'var(--paper)',padding:'12px 28px',borderRadius:99,fontWeight:700,cursor:'pointer' }}>Done</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function StudentVoice() {
  const [concerns, setConcerns] = useState(SEED_CONCERNS)
  const [filter, setFilter] = useState('all')
  const [modal, setModal] = useState(false)

  const upvote = id => setConcerns(prev => prev.map(c => c.id === id ? { ...c, upvoted:!c.upvoted, upvotes: c.upvoted ? c.upvotes-1 : c.upvotes+1 } : c))

  const addConcern = ({ title, body, cat, anon }) => {
    setConcerns(prev => [{
      id: Date.now(), title, body, cat,
      status:'Submitted', anon, author: anon ? 'Anonymous' : 'You', days:0, upvotes:1, upvoted:true,
    }, ...prev])
  }

  const statuses = ['all', ...STATUS_STEPS]
  const displayed = concerns.filter(c => filter === 'all' || c.status === filter)

  const statusCounts = STATUS_STEPS.reduce((acc, s) => ({ ...acc, [s]: concerns.filter(c=>c.status===s).length }), {})

  return (
    <div style={{ padding:'80px 48px 120px', maxWidth:1100, margin:'0 auto' }}>

      {/* header */}
      <div style={{ marginBottom:56 }}>
        <div style={{ fontFamily:'var(--font-hand)', color:'var(--terra)', fontSize:'1.3rem', marginBottom:12 }}>speak up</div>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:20, flexWrap:'wrap' }}>
          <h1 style={{ fontSize:'clamp(2rem,5vw,3.6rem)' }}>
            Student <em style={{ color:'var(--terra)', fontStyle:'italic', fontWeight:400 }}>Voice.</em>
          </h1>
          <button onClick={() => setModal(true)} style={{
            background:'var(--terra)', color:'var(--paper)', padding:'13px 26px', borderRadius:99,
            fontWeight:700, fontSize:'0.9rem', flexShrink:0,
            transition:'transform 0.25s ease, box-shadow 0.25s ease',
          }}
          onMouseOver={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 10px 24px rgba(201,89,75,0.3)'}}
          onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
            + Submit a concern
          </button>
        </div>
        <p style={{ color:'var(--slate)', fontSize:'1.05rem', marginTop:14, maxWidth:'54ch', lineHeight:1.65 }}>
          Every submission gets tracked from received to resolved. No concern disappears into a box — you'll know exactly where it stands.
        </p>
      </div>

      {/* status overview strip */}
      <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:40 }}>
        {STATUS_STEPS.map(s => {
          const sc = STATUS_COLORS[s]
          return (
            <div key={s} style={{ background:'var(--surface)', border:'1px solid var(--line)', borderRadius:12, padding:'14px 18px', flex:'1 1 130px', minWidth:100 }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'1.6rem', color:sc.color, fontWeight:600 }}>{statusCounts[s]}</div>
              <div style={{ fontSize:'0.75rem', color:'var(--slate)', marginTop:4 }}>{s}</div>
            </div>
          )
        })}
      </div>

      {/* filters */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:28 }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            background: filter === s ? 'var(--paper)' : 'var(--surface)',
            color: filter === s ? 'var(--ink)' : 'var(--slate)',
            border: `1px solid ${filter === s ? 'var(--paper)' : 'var(--line)'}`,
            padding:'7px 15px', borderRadius:99, fontSize:'0.82rem', fontWeight: filter === s ? 600 : 400, cursor:'pointer', transition:'all 0.2s',
          }}>
            {s === 'all' ? 'All concerns' : s}
          </button>
        ))}
      </div>

      {/* concern cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:20 }}>
        {displayed.map(c => <ConcernCard key={c.id} concern={c} onUpvote={upvote} />)}
        {displayed.length === 0 && (
          <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'80px 0', color:'var(--slate)' }}>
            <div style={{ fontSize:'2rem', marginBottom:14 }}>📭</div>
            <p>No concerns in this status yet.</p>
          </div>
        )}
      </div>

      <SubmitModal open={modal} onClose={() => setModal(false)} onSubmit={addConcern} />
    </div>
  )
}
