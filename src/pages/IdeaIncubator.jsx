import { useState, useEffect } from 'react'

const THRESHOLD = 150

const SEED = [
  { id:1, title:'Microwave in the senior lounge', desc:'Half of us bring lunch from home and there\'s nowhere to heat it up. One microwave fixes a daily annoyance for hundreds of students.', cat:'campus', author:'Aria K.', votes:142, voted:false, days:2, status:'trending' },
  { id:2, title:'Mental health check-in days', desc:'One no-homework, no-test day per month. Schools that tried this saw fewer mid-semester burnouts.', cat:'wellbeing', author:'Devon R.', votes:211, voted:false, days:6, status:'approved' },
  { id:3, title:'Open-source club project board', desc:'A shared Kanban so tech club projects don\'t die when the lead graduates. Handoffs would actually work.', cat:'tech', author:'Maya S.', votes:89, voted:false, days:1, status:'gathering' },
  { id:4, title:'Silent study hour in the library', desc:'Designate the last hour before close as silent-only. Right now it\'s impossible to focus during exam season.', cat:'academics', author:'Theo L.', votes:178, voted:false, days:9, status:'approved' },
  { id:5, title:'Monthly outdoor movie night', desc:'Projector on the back field, blankets, popcorn stand run by a different club each month. Low cost, high morale.', cat:'events', author:'Priya N.', votes:96, voted:false, days:3, status:'gathering' },
  { id:6, title:'Peer tutoring credit hours', desc:'Let tutoring count toward community service hours so more upperclassmen actually sign up to help.', cat:'academics', author:'Sam O.', votes:134, voted:false, days:5, status:'trending' },
  { id:7, title:'Anonymous bullying report QR codes', desc:'Posters with a QR code to an anonymous form, placed in every hallway and bathroom.', cat:'wellbeing', author:'Lena F.', votes:203, voted:false, days:11, status:'approved' },
  { id:8, title:'Real-time bus delay board', desc:'A screen in the main hall pulling live bus data so nobody stands in the cold for a bus 20 minutes out.', cat:'tech', author:'Caleb W.', votes:67, voted:false, days:1, status:'gathering' },
  { id:9, title:'Cultural food fair, twice a year', desc:'Each club runs a table. We did this once and it was the best-attended event all year.', cat:'events', author:'Zara M.', votes:156, voted:false, days:8, status:'trending' },
]

const CATS = { academics:'Academics', wellbeing:'Wellbeing', events:'Events', tech:'Tech', campus:'Campus life' }
const CAT_COLORS = { academics:'var(--gold)', wellbeing:'var(--green)', events:'var(--terra)', tech:'var(--slate)', campus:'var(--gold)' }

const STATUS_MAP = {
  approved: { label:'✓ Approved for build', color:'var(--green)' },
  trending: { label:'↑ Trending to threshold', color:'var(--gold)' },
  gathering:{ label:'Gathering votes', color:'var(--slate-dim)' },
}

function ProgressBar({ votes }) {
  const pct = Math.min(100, Math.round((votes / THRESHOLD) * 100))
  return (
    <div>
      <div style={{ height:5, background:'var(--surface-3)', borderRadius:99, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:'linear-gradient(90deg, var(--gold), var(--terra))', borderRadius:99, transition:'width 0.8s cubic-bezier(.22,1,.36,1)' }}/>
      </div>
      <div style={{ fontSize:'0.7rem', color:'var(--slate-dim)', marginTop:6 }}>{votes} / {THRESHOLD} votes to build threshold</div>
    </div>
  )
}

function IdeaCard({ idea, onVote }) {
  const s = STATUS_MAP[idea.status] || STATUS_MAP.gathering
  return (
    <div style={{
      background:'var(--surface)', border:'1px solid var(--line)', borderRadius:16,
      padding:'22px 20px', display:'flex', flexDirection:'column', gap:14,
      transition:'transform 0.35s cubic-bezier(.22,1,.36,1), border-color 0.25s',
    }}
    onMouseOver={e=>{ e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.borderColor='rgba(232,197,71,0.28)' }}
    onMouseOut={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.borderColor='var(--line)' }}
    >
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:10 }}>
        <span style={{ fontSize:'0.7rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.05em', padding:'3px 10px', borderRadius:99, background:`${CAT_COLORS[idea.cat]}18`, color:CAT_COLORS[idea.cat] }}>
          {CATS[idea.cat]}
        </span>
        <span style={{ fontSize:'0.68rem', fontWeight:600, color:s.color, whiteSpace:'nowrap' }}>{s.label}</span>
      </div>

      <h3 style={{ fontSize:'1.05rem', fontWeight:500, lineHeight:1.35 }}>{idea.title}</h3>
      <p style={{ fontSize:'0.85rem', color:'var(--slate)', lineHeight:1.6, flex:1 }}>{idea.desc}</p>
      <ProgressBar votes={idea.votes} />

      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:10, borderTop:'1px solid var(--line)' }}>
        <div style={{ fontSize:'0.78rem', color:'var(--slate-dim)', display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ width:20, height:20, borderRadius:'50%', background:'linear-gradient(135deg,var(--gold),var(--terra))', display:'inline-block', flexShrink:0 }}/>
          {idea.author} · {idea.days}d ago
        </div>
        <button onClick={() => onVote(idea.id)} style={{
          display:'flex', alignItems:'center', gap:6,
          background: idea.voted ? 'var(--gold)' : 'var(--surface-2)',
          color: idea.voted ? 'var(--ink)' : 'var(--paper)',
          border: `1px solid ${idea.voted ? 'var(--gold)' : 'var(--line)'}`,
          padding:'6px 14px', borderRadius:99, fontSize:'0.82rem', fontWeight:600,
          transition:'all 0.2s ease', cursor:'pointer',
        }}>
          <span style={{ transform: idea.voted ? 'translateY(-1px)' : 'none', transition:'transform 0.2s' }}>▲</span>
          <span style={{ fontVariantNumeric:'tabular-nums' }}>{idea.votes}</span>
        </button>
      </div>
    </div>
  )
}

function PitchModal({ open, onClose, onSubmit }) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [cat, setCat] = useState('academics')
  const [done, setDone] = useState(false)

  const submit = () => {
    if (!title.trim() || !desc.trim()) return
    onSubmit({ title, desc, cat })
    setDone(true)
  }
  const close = () => { onClose(); setTimeout(() => { setDone(false); setTitle(''); setDesc('') }, 300) }

  const inp = {
    width:'100%', background:'var(--surface-2)', border:'1px solid var(--line)', color:'var(--paper)',
    padding:'11px 13px', borderRadius:10, fontSize:'0.9rem', fontFamily:'var(--font-body)',
    outline:'none',
  }

  return (
    <div style={{
      position:'fixed', inset:0, background:'rgba(0,0,0,0.65)', backdropFilter:'blur(6px)',
      zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:24,
      opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none', transition:'opacity 0.3s',
    }} onClick={e => { if (e.target === e.currentTarget) close() }}>
      <div style={{
        background:'var(--surface)', border:'1px solid var(--line)', borderRadius:20, maxWidth:500, width:'100%',
        padding:36, position:'relative',
        transform: open ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
        transition:'transform 0.35s cubic-bezier(.22,1,.36,1)',
        maxHeight:'90vh', overflowY:'auto',
      }}>
        <button onClick={close} style={{ position:'absolute', top:18, right:18, background:'var(--surface-2)', color:'var(--slate)', width:30, height:30, borderRadius:'50%', fontSize:'1rem', cursor:'pointer', border:'none' }}>✕</button>

        {!done ? (
          <>
            <div style={{ display:'inline-block', background:'var(--gold)', color:'var(--ink)', fontFamily:'var(--font-hand)', fontSize:'1.1rem', padding:'4px 14px', transform:'rotate(-2deg)', marginBottom:18 }}>new pitch</div>
            <h2 style={{ fontSize:'1.6rem', marginBottom:20 }}>What's your idea?</h2>

            {[
              { label:'Title', el:<input style={inp} value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Microwave in the senior lounge" onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='var(--line)'}/> },
              { label:'Category', el:<select style={inp} value={cat} onChange={e=>setCat(e.target.value)}>{Object.entries(CATS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select> },
              { label:'Describe it', el:<textarea style={{...inp, minHeight:90, resize:'vertical'}} value={desc} onChange={e=>setDesc(e.target.value)} placeholder="What's the idea, and why would it help?" onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='var(--line)'}/> },
            ].map(f => (
              <div key={f.label} style={{ marginBottom:16 }}>
                <label style={{ display:'block', fontSize:'0.82rem', color:'var(--slate)', marginBottom:7, fontWeight:500 }}>{f.label}</label>
                {f.el}
              </div>
            ))}

            <div style={{ display:'flex', gap:12, marginTop:24 }}>
              <button onClick={close} style={{ border:'1px solid var(--line)', color:'var(--paper)', padding:'12px 20px', borderRadius:99, fontWeight:600, fontSize:'0.88rem', background:'none', cursor:'pointer' }}>Cancel</button>
              <button onClick={submit} style={{ flex:1, background:'var(--gold)', color:'var(--ink)', padding:'12px 0', borderRadius:99, fontWeight:700, fontSize:'0.9rem', cursor:'pointer', transition:'opacity 0.2s' }}
              onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
                Submit pitch →
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign:'center', padding:'20px 0' }}>
            <div style={{ fontSize:'2.4rem', marginBottom:14 }}>✓</div>
            <h2 style={{ fontSize:'1.6rem', marginBottom:10 }}>Pitched!</h2>
            <p style={{ color:'var(--slate)', fontSize:'0.9rem' }}>Your idea is live — share it and rally some votes.</p>
            <button onClick={close} style={{ marginTop:28, background:'var(--gold)', color:'var(--ink)', padding:'12px 28px', borderRadius:99, fontWeight:700, cursor:'pointer' }}>Done</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function IdeaIncubator() {
  const [ideas, setIdeas] = useState(SEED)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('top')
  const [modal, setModal] = useState(false)

  const toggleVote = id => {
    setIdeas(prev => prev.map(i => i.id === id
      ? { ...i, voted: !i.voted, votes: i.voted ? i.votes - 1 : i.votes + 1,
          status: !i.voted && (i.votes + 1) >= THRESHOLD ? 'approved' : !i.voted && (i.votes + 1) >= THRESHOLD * 0.7 ? 'trending' : i.status }
      : i
    ))
  }

  const addIdea = ({ title, desc, cat }) => {
    setIdeas(prev => [{
      id: Date.now(), title, desc, cat,
      author: 'You', votes: 1, voted: true, days: 0, status: 'gathering',
    }, ...prev])
  }

  const displayed = ideas
    .filter(i => filter === 'all' || i.cat === filter)
    .sort((a,b) => sort === 'top' ? b.votes - a.votes : sort === 'new' ? a.days - b.days : (THRESHOLD - b.votes) - (THRESHOLD - a.votes))

  return (
    <div style={{ padding:'80px 48px 120px', maxWidth:1100, margin:'0 auto' }}>

      {/* hero */}
      <div style={{ textAlign:'center', marginBottom:56, position:'relative' }}>
        <div style={{ position:'absolute', top:-40, left:'50%', transform:'translateX(-50%)', width:500, height:300, background:'radial-gradient(ellipse,rgba(232,197,71,0.10),transparent 70%)', filter:'blur(30px)', pointerEvents:'none' }}/>
        <div style={{ display:'inline-block', background:'var(--gold)', color:'var(--ink)', fontFamily:'var(--font-hand)', fontSize:'1.1rem', padding:'4px 16px', transform:'rotate(-2deg)', marginBottom:22 }}>pitch it · vote on it · we build it</div>
        <h1 style={{ fontSize:'clamp(2rem,5vw,3.8rem)', marginBottom:14 }}>
          Got an idea? <em style={{ color:'var(--gold)', fontStyle:'italic', fontWeight:400 }}>Pitch it here.</em>
        </h1>
        <p style={{ color:'var(--slate)', fontSize:'1.05rem', maxWidth:'46ch', margin:'0 auto', lineHeight:1.6 }}>
          Every idea starts as a sticky note. The ones students vote up the most, we actually build — with you, if you want in.
        </p>

        {/* mini stats */}
        <div style={{ display:'flex', justifyContent:'center', gap:50, marginTop:38, flexWrap:'wrap' }}>
          {[['126', 'ideas pitched'], ['18', 'built so far'], ['4,302', 'votes cast']].map(([n,l]) => (
            <div key={l} style={{ textAlign:'center' }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--gold)', fontWeight:600 }}>{n}</div>
              <div style={{ fontSize:'0.78rem', color:'var(--slate)', marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* pitch CTA bar */}
      <div style={{
        background:'var(--surface)', border:'1px dashed rgba(232,197,71,0.35)', borderRadius:16,
        padding:'24px 28px', display:'flex', alignItems:'center', justifyContent:'space-between',
        gap:20, flexWrap:'wrap', marginBottom:48,
      }}>
        <div>
          <h3 style={{ fontSize:'1.2rem', fontWeight:500, marginBottom:5 }}>Have an idea worth trying?</h3>
          <p style={{ color:'var(--slate)', fontSize:'0.88rem' }}>Takes two minutes. The whole school gets to vote.</p>
        </div>
        <button onClick={() => setModal(true)} style={{
          background:'var(--gold)', color:'var(--ink)', padding:'12px 24px', borderRadius:99,
          fontWeight:700, fontSize:'0.9rem', whiteSpace:'nowrap',
          transition:'transform 0.25s ease, box-shadow 0.25s ease',
        }}
        onMouseOver={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 10px 24px rgba(232,197,71,0.25)'}}
        onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
          + Pitch an idea
        </button>
      </div>

      {/* controls */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, flexWrap:'wrap', marginBottom:30 }}>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          {[['all','All ideas'],['academics','Academics'],['wellbeing','Wellbeing'],['events','Events'],['tech','Tech'],['campus','Campus']].map(([val,lbl]) => (
            <button key={val} onClick={() => setFilter(val)} style={{
              background: filter === val ? 'var(--paper)' : 'var(--surface)',
              color: filter === val ? 'var(--ink)' : 'var(--slate)',
              border: `1px solid ${filter === val ? 'var(--paper)' : 'var(--line)'}`,
              padding:'7px 15px', borderRadius:99, fontSize:'0.82rem', fontWeight: filter === val ? 600 : 400,
              cursor:'pointer', transition:'all 0.2s',
            }}>{lbl}</button>
          ))}
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{
          background:'var(--surface)', border:'1px solid var(--line)', color:'var(--paper)',
          padding:'8px 14px', borderRadius:99, fontSize:'0.82rem', cursor:'pointer',
        }}>
          <option value="top">Top voted</option>
          <option value="new">Newest</option>
          <option value="close">Closest to threshold</option>
        </select>
      </div>

      {/* grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:20 }}>
        {displayed.map(idea => (
          <IdeaCard key={idea.id} idea={idea} onVote={toggleVote} />
        ))}
        {displayed.length === 0 && (
          <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'80px 0', color:'var(--slate)' }}>
            <div style={{ fontSize:'2rem', marginBottom:14 }}>💡</div>
            <p>No ideas in this category yet. Be the first to pitch one!</p>
          </div>
        )}
      </div>

      <PitchModal open={modal} onClose={() => setModal(false)} onSubmit={addIdea} />
    </div>
  )
}
