import { useEffect, useRef, useState } from 'react'
import { PALETTES, applyPalette, customPalette } from './palettes'
import './caseNews.css'
import leadership from './assets/leadership.jpg'
import seminar from './assets/seminar.jpg'
import handshake from './assets/handshake.jpg'
import audience from './assets/audience.jpg'
import workshop from './assets/workshop.jpg'
import caseOne from './assets/case-1.webp'
import caseTwo from './assets/case-2.jpg'

const PAGES = [['home', 'Home'], ['programs', 'Programs'], ['impact', 'Our Impact'], ['contact', 'Contact']]

const PROGRAMS = [
  { k: 'lead', i: '★', t: 'Leadership', d: 'Coaching-based workshops that turn managers into leaders people want to follow.', o: ['Lead through change with confidence', 'Give feedback that changes behaviour', 'Build trust and accountability in teams'], a: 'Managers to senior leaders' },
  { k: 'sales', i: '↗', t: 'Sales', d: 'Consultative selling, account mastery and objection handling that close more, and better, deals.', o: ['Run sharper discovery conversations', 'Handle objections without discounting', 'Grow and protect key accounts'], a: 'Sales teams and account managers' },
  { k: 'nego', i: '⚖', t: 'Negotiation', d: 'Master leverage, trade-offs and value. We train both sides of the table.', o: ['Prepare with BATNA and clear priorities', 'Trade value instead of giving it away', 'Negotiate with suppliers and clients'], a: 'Sales and procurement teams' },
  { k: 'soft', i: '♥', t: 'Soft Skills', d: 'Communication, EQ and conflict resolution that make collaboration feel effortless.', o: ['Communicate with clarity and presence', 'Manage stress and difficult people', 'Collaborate across teams'], a: 'All employees' },
  { k: 'team', i: '⚑', t: 'Team Building', d: 'Delegation, feedback and tough conversations for new managers, plus teams aligned around outcomes.', o: ['Delegate without losing control', 'Hold performance conversations', 'Align a team around shared goals'], a: 'New managers and intact teams' },
  { k: 'hire', i: '✎', t: 'Interviewing', d: 'Hire sharper. Reduce bias, ask better questions and decide with confidence.', o: ['Structure interviews that predict success', 'Spot and reduce bias', 'Make confident hiring decisions'], a: 'Hiring managers and HR' },
]

const TESTI = [
  { q: 'They help people think differently, challenge perspectives and translate thoughts into action.', n: 'R. Mohammed Irfan', r: 'L&D Consultant' },
  { q: 'The leadership development program was impactful, practical, and immediately useful.', n: 'Tarak Dalal', r: 'Sr. Manager' },
  { q: 'The communication skills program improved clarity and collaboration across our organisation.', n: 'Sarah', r: 'HR Manager' },
]

/* ---------- CASE STUDIES: add more blocks here ---------- */
// link: put the "Read case study" page link here. Leave '' to hide the link.
const CASES = [
  {
    tag: 'Manufacturing · Procurement',
    t: 'Negotiation Skills Workshop: ₹57 Lakh+ in Procurement Cost Savings',
    d: 'A four-stage training journey built around live cases for 75 procurement professionals, with ₹57 lakh+ in self-reported procurement cost savings for the projected year.',
    img: caseOne,
    link: '',
    full: {
      intro: "How negotiation training built on the team's own live cases helped a manufacturing procurement team negotiate with data, confidence and a plan.",
      facts: [
        ['Industry', 'Electronics & consumer durables manufacturing'],
        ['Participants', '75 procurement professionals'],
        ['Programme', 'Workshop, 45-day booster and live action learning'],
        ['Result', '₹57 lakh+ savings for the projected year'],
      ],
      challenge: 'Volatile prices, sole-source suppliers and urgent deals left little time to prepare, while suppliers pushed price increases without cost breakdowns.',
      did: [
        ['Discovery and pre-assessment', "A baseline, plus live cases built from the team's own supplier situations."],
        ['2-day negotiation workshop', 'BATNA and ZOPA, single-source suppliers, volatile markets and value engineering.'],
        ['45-day booster', 'Skills reinforced on the negotiations they were handling at the time.'],
        ['Live action learning', 'Individual calls where each person applied the framework to a real negotiation.'],
      ],
      stats: [
        ['17 of 22', 'reported measurable cost savings'],
        ['₹57 lakh+', 'procurement savings, projected year'],
        ['74%', 'average Skill Application Index'],
        ['13 of 22', 'now lead high-leverage negotiations independently'],
      ],
      chart: [['Preparation', 69], ['Beyond-price levers', 76], ['Tactic handling', 79], ['High-leverage suppliers', 70]],
      note: 'Based on participants who completed the post-training assessment. Savings are self-reported and calculated conservatively.',
    },
  },
  {
    tag: 'Pharmaceutical',
    t: 'Sales Leadership Training for a Pharma Company: Building Bench Strength Among Regional Business Managers',
    d: 'A customised RBM Excellence Workshop for ten senior regional business managers — industry-specific scenarios, individual feedback reports, and a repeat mandate for the ASM population.',
    img: caseTwo,
    link: '',
    full: {
      intro: 'A customised RBM Excellence Workshop that gave ten senior regional business managers practical tools built around their own field reality.',
      facts: [
        ['Industry', 'Pharmaceutical'],
        ['Participants', '10 senior regional business managers'],
        ['Programme', 'RBM Excellence Workshop, built from scratch'],
        ['Result', 'Repeat mandate for the ASM population'],
      ],
      challenge: 'The company needed sales leaders with a shared language for delegation, feedback and planning, using examples from their own territories.',
      did: [
        ['Custom participant workbook', 'Working exercises on delegation, listening, goal-setting and performance conversations.'],
        ['Company-specific scenarios', 'Every role-play was written around situations these managers actually face.'],
        ['Reference flashcards', 'Delegation stages, the delegation matrix and the SAID feedback model as desk cards.'],
        ['Field-day time exercise', "A minute-by-minute log of a real working day, built from the managers' own reality."],
      ],
      quote: 'This was not a random day in a random person\'s life. It was their own daily schedule.',
    },
  },
]

/* ---------- IMAGES ---------- */
// Photos live in src/assets and are imported at the top of this file.
const IMG = {
  hero: leadership,
  program: {
    lead: leadership, sales: seminar, nego: handshake,
    soft: audience, team: workshop, hire: handshake,
  },
  gallery: [
    [workshop, 'Workshop'], [audience, 'Training session'], [seminar, 'Seminar'],
    [leadership, 'Leadership session'], [handshake, 'Partnership'],
  ],
  clients: Array.from({ length: 8 }, (_, i) => `/images/client-${i + 1}.png`),
}

/* ---------- small building blocks ---------- */
function Pic({ src, alt = '', className = '', fit = 'cover', label = 'Add image' }) {
  const [bad, setBad] = useState(false)
  useEffect(() => setBad(false), [src])
  return (
    <div className={'pic ' + className}>
      {bad ? <span className="ph-img">{label}</span> : <img src={src} alt={alt} loading="lazy" style={{ objectFit: fit }} onError={() => setBad(true)} />}
    </div>
  )
}

function Lightbox({ i, set }) {
  const n = IMG.gallery.length, [src, cap] = IMG.gallery[i]
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') set(null)
      if (e.key === 'ArrowRight') set((i + 1) % n)
      if (e.key === 'ArrowLeft') set((i - 1 + n) % n)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [i])
  return (
    <div className="lb" onClick={() => set(null)}>
      <button className="lbn l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); set((i - 1 + n) % n) }}>‹</button>
      <div onClick={(e) => e.stopPropagation()}><Pic src={src} alt={cap} fit="contain" className="lbpic" /><p className="lbcap">{cap}</p></div>
      <button className="lbn r" aria-label="Next" onClick={(e) => { e.stopPropagation(); set((i + 1) % n) }}>›</button>
      <button className="lbx" aria-label="Close" onClick={() => set(null)}>×</button>
    </div>
  )
}

function R({ children, className = '', ...p }) {
  const ref = useRef()
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current.classList.add('on'); o.disconnect() } }, { threshold: 0.1 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className={'rv ' + className} {...p}>{children}</div>
}

function Tilt({ children, className = '', max = 9, ...p }) {
  const ref = useRef()
  const move = (e) => {
    const el = ref.current, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * max * 2}deg) rotateX(${(0.5 - y) * max * 2}deg) translateY(-6px)`
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%')
  }
  return <div ref={ref} className={'tilt ' + className} onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = '')} {...p}>{children}</div>
}

function Tabs({ items, active, onChange, children }) {
  return (
    <div className="seg" role="tablist">
      {items.map(([k, l]) => (
        <button key={k} role="tab" aria-selected={active === k} className={active === k ? 'on' : ''} onClick={() => onChange(k)}>{l}</button>
      ))}
      {children}
    </div>
  )
}

/* ---------- colour palette switcher ---------- */
function Picker() {
  const [open, setOpen] = useState(false), [cur, setCur] = useState(0), [cu, setCu] = useState(['#14213D', '#C99A2E', '#FBF8F1'])
  const box = useRef()
  const save = (o) => { try { localStorage.setItem('mm-pal', JSON.stringify(o)) } catch { /* storage blocked */ } }
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('mm-pal') || 'null')
      if (s && s.c) { setCu(s.c); setCur(-1); applyPalette(customPalette(...s.c)) }
      else if (s && PALETTES[s.i]) { setCur(s.i); applyPalette(PALETTES[s.i].s) }
    } catch { /* ignore */ }
    const off = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('click', off)
    return () => document.removeEventListener('click', off)
  }, [])
  const pick = (i) => { setCur(i); applyPalette(PALETTES[i].s); save({ i }) }
  const custom = (j, v) => { const n = [...cu]; n[j] = v; setCu(n); setCur(-1); applyPalette(customPalette(...n)); save({ c: n }) }
  return (
    <div className="pal" ref={box}>
      <button className="palbtn" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dots"><i /><i /><i /></span>Colours
      </button>
      {open && (
        <div className="palpanel">
          <b>Choose a colour palette</b>
          {PALETTES.map((p, i) => (
            <button key={p.n} className={'pr' + (cur === i ? ' on' : '')} onClick={() => pick(i)}>
              <span><b>{p.n}</b><small>{p.d}</small></span>
              <span className="sw">{['main', 'navy2', 'gold', 'bg', 'soft'].map((k) => <i key={k} style={{ background: p.s[k] }} />)}</span>
            </button>
          ))}
          <div className="cust"><span>Custom palette</span>
            {['Primary', 'Accent', 'Background'].map((l, j) => (
              <label key={l}>{l}<input type="color" value={cu[j]} onChange={(e) => custom(j, e.target.value)} /></label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------- pages ---------- */
function Hero({ go }) {
  const ref = useRef()
  const move = (e) => {
    const r = ref.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.firstChild.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`
  }
  return (
    <>
      <div className="hero"><div className="w hg">
        <div>
          <span className="eyebrow">India's behavioural training partner · Mumbai</span>
          <h1>Training that turns good teams into <em>exceptional leaders.</em></h1>
          <p className="lead">20+ years. 100,000+ professionals. One promise: behaviour change that shows up in your results, not just your feedback forms.</p>
          <div className="cta"><button className="btn gold" onClick={() => go('contact')}>Request a Proposal</button><button className="btn out" onClick={() => go('programs')}>Explore Programs</button></div>
        </div>
        <div className="stage" ref={ref} onMouseMove={move} onMouseLeave={() => (ref.current.firstChild.style.transform = '')}>
          <div className="scene">
            <div className="pl p1"><small>Professionals trained</small><b>100,000+</b><small>across 50+ cities</small>
              {[86, 64, 78].map((w) => <div className="bar" key={w}><s style={{ width: w + '%' }} /></div>)}</div>
            <div className="pl p2"><Pic src={IMG.hero} alt="Mind Makers training session" label="Add hero photo" /><span className="badge">Live training</span></div>
            <div className="pl p3">NLP-based behaviour change that sticks</div>
            <div className="pl p4"><b>20+ yrs</b><br />Onsite, virtual and blended delivery</div>
            <div className="orb" />
          </div>
        </div>
      </div></div>
      <div className="w stats"><div className="sg">
        {[['50+', 'Cities reached'], ['100,000+', 'Professionals trained'], ['400+', 'Happy clients'], ['20+', 'Years of experience']].map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
      </div></div>
    </>
  )
}

function Home({ go, openProgram }) {
  return (
    <>
      <Hero go={go} />
      <section><div className="w">
        <R className="hd"><span className="k">What we do</span><h2>Six disciplines. <em>One outcome:</em> people who perform.</h2></R>
        <div className="pg">
          {PROGRAMS.map((p) => (
            <R key={p.k}><Tilt className="card" onClick={() => openProgram(p.k)}>
              <div className="ic">{p.i}</div><h3>{p.t}</h3><p>{p.d}</p><span className="more">Explore →</span>
            </Tilt></R>
          ))}
        </div>
      </div></section>
      <section style={{ paddingTop: 0 }}><div className="w"><R className="plan">
        <div><span className="k" style={{ color: 'var(--gold-hi)' }}>Programme planner</span><h2>Not sure where to start? <em>Start here.</em></h2>
          <p>Describe your team's challenge in two minutes. We'll shape a programme around it.</p>
          <button className="btn gold" onClick={() => go('contact')}>Request a Proposal</button></div>
      </R></div></section>
    </>
  )
}

function Programs({ active, setActive, go }) {
  const p = PROGRAMS.find((x) => x.k === active) || PROGRAMS[0]
  return (
    <section><div className="w">
      <div className="hd"><span className="k">Programs</span><h2>Programs built around <em>your</em> outcomes.</h2><p>No off-the-shelf decks. Every programme is shaped around your goals, your people and the results you want to measure.</p></div>
      <div className="ptabs">
        <div className="plist" role="tablist">
          {PROGRAMS.map((x) => (
            <button key={x.k} role="tab" aria-selected={x.k === p.k} className={x.k === p.k ? 'on' : ''} onClick={() => setActive(x.k)}>
              <span className="ic sm">{x.i}</span>{x.t}
            </button>
          ))}
        </div>
        <div className="stackwrap" key={p.k}>
          <div className="lay l1" /><div className="lay l2" />
          <Tilt className="pane" max={5}>
            <div className="banner"><Pic src={IMG.program[p.k]} alt={p.t + ' programme'} /><div className="ic">{p.i}</div></div>
            <h3>{p.t}</h3><p className="pd">{p.d}</p>
            <ul className="ls">{p.o.map((o) => <li key={o}>{o}</li>)}</ul>
            <div className="chips"><span>Onsite, virtual or blended</span><span>Duration set with you</span><span>{p.a}</span></div>
            <button className="btn gold" onClick={() => go('contact')}>Request a Proposal</button>
          </Tilt>
        </div>
      </div>
    </div></section>
  )
}

function CaseDetail({ c, back }) {
  const f = c.full
  return (
    <article className="cd">
      <button className="btn out sm cdback" onClick={back}>← Back to case studies</button>
      <small className="cs-tag">{c.tag}</small>
      <h2 className="cdh">{c.t}</h2>
      <p className="lead2">{f.intro}</p>
      <Pic src={c.img} alt={c.t} className="cd-hero" />
      <div className="cdfacts">{f.facts.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</div>

      <h3 className="cdt">The challenge</h3>
      <p>{f.challenge}</p>

      <h3 className="cdt">What we did</h3>
      <div className="cddo">{f.did.map(([t, p], i) => (
        <div key={t}><i>{i + 1}</i><div><b>{t}</b><span>{p}</span></div></div>
      ))}</div>

      {f.quote && <blockquote className="cdq">{f.quote}</blockquote>}

      {f.stats && <>
        <h3 className="cdt">The results</h3>
        <div className="cdstats">{f.stats.map(([b, s]) => <Tilt className="card" key={s} max={5}><b>{b}</b><span>{s}</span></Tilt>)}</div>
      </>}
      {f.chart && <div className="cdchart"><b>Skill Application: Cohort Score</b>
        {f.chart.map(([l, v]) => (
          <div className="cdrow" key={l}><span>{l}</span><div className="cdbar"><i style={{ width: v + '%' }} /></div><em>{v}%</em></div>
        ))}
      </div>}
      {f.note && <p className="cdnote">{f.note}</p>}

      <button className="btn gold" onClick={back}>See more case studies</button>
    </article>
  )
}

function Impact() {
  const [tab, setTab] = useState('t'), [lb, setLb] = useState(null), [open, setOpen] = useState(null)
  if (open !== null) return <section><div className="w"><CaseDetail c={CASES[open]} back={() => { setOpen(null); window.scrollTo({ top: 0 }) }} /></div></section>
  return (
    <section><div className="w">
      <div className="hd"><span className="k">Our Impact</span><h2>Don't take our word. <em>Take theirs.</em></h2><p>Real words, real sessions and the organisations we've trained.</p></div>
      <Tabs items={[['t', 'Testimonials'], ['g', 'Gallery'], ['l', 'Clients'], ['c', 'Case studies']]} active={tab} onChange={setTab} />
      <div className="pg" key={tab}>
        {tab === 't' && TESTI.map((t) => (
          <Tilt className="card quote" key={t.n}><p>{t.q}</p><b>{t.n}</b><small>{t.r}</small></Tilt>
        ))}
        {tab === 'g' && <div className="gal">{IMG.gallery.map(([src, cap], i) => (
          <button className="gi" key={cap} onClick={() => setLb(i)}><Pic src={src} alt={cap} /><span>{cap}</span></button>
        ))}</div>}
        {tab === 'l' && <div className="logos">{IMG.clients.map((src, i) => (
          <Tilt className="logo-t" key={src} max={12}><Pic src={src} alt={'Client ' + (i + 1)} fit="contain" label="Client logo" /></Tilt>
        ))}</div>}
        {tab === 'c' && <div className="newslist" style={{ gridColumn: '1 / -1' }}>{CASES.map((c, i) => (
          <div
            className="news-row"
            key={c.t}
            onClick={c.full ? () => { setOpen(i); window.scrollTo({ top: 0 }) } : undefined}
            style={c.full ? undefined : { cursor: 'default' }}
          >
            <div className="news-body">
              <span className="news-tag">{c.tag}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              {c.full
                ? <span className="news-link">Explore the case study →</span>
                : c.link && <a className="news-link" href={c.link} target="_blank" rel="noreferrer">Explore the case study →</a>}
            </div>
            <Pic src={c.img} alt={c.t} className="news-pic" label="Add image" />
          </div>
        ))}</div>}
      </div>
      {lb !== null && <Lightbox i={lb} set={setLb} />}
    </div></section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section><div className="w ct">
      <div>
        <span className="k">Start a training plan</span>
        <h2>Let's build your team's <em>next chapter.</em></h2>
        <p className="lead2">Tell us a little about your team. We'll come back with a clear plan, not a sales pitch.</p>
        <div className="ci">
          <a href="https://wa.me/919820349516"><i className="wa">✆</i>WhatsApp us</a>
          <a href="mailto:info@mindmakerstraining.com"><i className="em">✉</i>Email us</a>
          <a href="tel:+919820349516"><i className="ph">☎</i>+91 98203 49516</a>
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
        <div><label>Company name<input required /></label></div>
        <div><label>Participants<input type="number" min="1" /></label></div>
        <div className="f"><label>Training need<select>{PROGRAMS.map((p) => <option key={p.k}>{p.t}</option>)}</select></label></div>
        <div><label>Work email<input type="email" required /></label></div>
        <div><label>Preferred date<input type="date" /></label></div>
        <div className="f"><button className="btn gold wide" type="submit">Submit enquiry</button></div>
        {sent && <div className="ok f">Thank you! This is a design preview, so nothing was sent.</div>}
      </form>
    </div></section>
  )
}

export default function App() {
  const [page, setPage] = useState('home'), [prog, setProg] = useState('lead'), [m, setM] = useState(false)
  const go = (k) => { setPage(k); setM(false); window.scrollTo({ top: 0 }) }
  const openProgram = (k) => { setProg(k); go('programs') }
  return (
    <>
      <header className="top"><div className="w nav">
        <button className="logo" onClick={() => go('home')}><i>M</i>Mind Makers</button>
        <button className="burger" aria-label="Menu" onClick={() => setM(!m)}>☰</button>
        <nav className={m ? 'open' : ''}>
          {PAGES.map(([k, l]) => <button key={k} className={'nl' + (page === k ? ' on' : '')} onClick={() => go(k)}>{l}</button>)}
          <button className="btn gold sm" onClick={() => go('contact')}>Request a Proposal</button>
        </nav>
      </div></header>
      <main key={page} className="view">
        {page === 'home' && <Home go={go} openProgram={openProgram} />}
        {page === 'programs' && <Programs active={prog} setActive={setProg} go={go} />}
        {page === 'impact' && <Impact />}
        {page === 'contact' && <Contact />}
      </main>
      <footer><div className="w fg">
        <div><div className="logo"><i>M</i>Mind Makers</div><p>Shaping minds. Building leaders.</p></div>
        <div className="fl">{PAGES.map(([k, l]) => <button key={k} onClick={() => go(k)}>{l}</button>)}</div>
      </div></footer>
      <Picker />
    </>
  )
}