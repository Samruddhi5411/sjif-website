import { useEffect, useRef, useState } from 'react'
import { img } from './data.js'

const PREVIEW = import.meta.env.VITE_PREVIEW === '1'
const local = import.meta.glob('./img/gallery/*.{jpg,jpeg,png}', { eager: true, import: 'default' })
const P = 'https://5.imimg.com/data5/SELLER/Default/'
const remote = ['2025/9/548617051/QE/HM/OS/1600315/agricultural-ci-casting-500x500.jpg','2025/9/548628393/KQ/DK/VB/1600315/gearbox-housing-castings-500x500.jpg','2025/9/546842306/WX/TM/YI/1600315/ductile-iron-gully-grating-500x500.jpeg','2025/9/542283094/LY/BO/XQ/1600315/en-124-ductile-iron-manhole-cover-500x500.jpg','2025/9/548635208/PQ/CB/GN/1600315/resilient-seated-gate-valve-500x500.jpg','2025/9/547725225/QQ/DS/LG/1600315/cast-iron-manhole-cover-500-mm-500x500.jpeg','2023/3/OE/SL/KA/1600315/img-20220728-wa0287-500x500.jpg','2025/3/493193032/FL/VH/UL/1600315/cast-iron-railing-500x500.jpg','2025/9/547729115/UE/MY/SP/1600315/ss-recessed-manhole-cover-500x500.jpeg','2025/9/547713018/IE/IF/MN/1600315/cast-iron-pipe-500x500.jpeg','2025/9/547779136/HI/SS/XS/1600315/industrial-frp-grating-500x500.jpeg','2025/9/547727679/IC/QG/RP/1600315/cast-iron-counter-weight-500x500.jpg'].map(x => P + x)

export function Album({ local: company }) {
  const saved = Object.values(local)
  const photos = [...company.map(([t,k]) => [t, img(k)]), ...(saved.length ? saved : PREVIEW ? [] : remote).map(u => ['SJIF product', u])]
  return <section><h2 className="rv">Company album</h2><div className="grid">{photos.map(([t,u]) => <figure key={u} className="magnify"><img src={u} alt={t} loading="lazy" /><figcaption>{t}</figcaption></figure>)}</div></section>
}

/* click any .magnify photo: full screen, wheel / buttons to zoom, drag to move, arrows to change */
export function Zoom() {
  const [list, setList] = useState([]), [i, setI] = useState(-1), [z, setZ] = useState(1), [p, setP] = useState([0,0])
  const go = n => { setI((n + list.length) % list.length); setZ(1); setP([0,0]) }
  const scale = d => setZ(v => Math.min(5, Math.max(1, v + d)))
  useEffect(() => {
    const open = e => {
      const f = e.target.closest?.('.magnify'); if (!f) return
      const all = [...document.querySelectorAll('.magnify img')]
      setList(all.map(x => [x.src, x.alt])); setI(all.indexOf(f.querySelector('img'))); setZ(1); setP([0,0])
    }
    const move = e => {
      const f = e.target.closest?.('.magnify'); if (!f) return
      const r = f.getBoundingClientRect()
      f.style.setProperty('--x', (e.clientX - r.left) / r.width * 100 + '%'); f.style.setProperty('--y', (e.clientY - r.top) / r.height * 100 + '%')
    }
    const close = () => setI(-1)
    addEventListener('click', open); addEventListener('pointermove', move); addEventListener('hashchange', close)
    return () => { removeEventListener('click', open); removeEventListener('pointermove', move); removeEventListener('hashchange', close) }
  }, [])
  useEffect(() => {
    let t
    const wake = () => { document.body.classList.add('moving'); clearTimeout(t); t = setTimeout(() => document.body.classList.remove('moving'), 1200) }
    addEventListener('pointermove', wake); addEventListener('pointerdown', wake)
    return () => { clearTimeout(t); removeEventListener('pointermove', wake); removeEventListener('pointerdown', wake) }
  }, [])
  useEffect(() => {
    if (i < 0) return
    const key = e => { if (e.key === 'Escape') setI(-1); if (e.key === 'ArrowRight') go(i+1); if (e.key === 'ArrowLeft') go(i-1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [i, list])
  if (i < 0 || !list[i]) return null
  return <div className="zoom" role="dialog" aria-modal="true" aria-label={list[i][1]} onWheel={e => scale(e.deltaY < 0 ? .25 : -.25)}>
    <img src={list[i][0]} alt={list[i][1]} draggable="false" style={{ transform: `translate(${p[0]}px,${p[1]}px) scale(${z})` }}
      onDoubleClick={() => { setZ(z > 1 ? 1 : 2.5); setP([0,0]) }} onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={e => e.buttons && setP(([x,y]) => [x + e.movementX, y + e.movementY])} />
    <button className="prev" onClick={() => go(i-1)} aria-label="Previous photo">←</button><button className="next" onClick={() => go(i+1)} aria-label="Next photo">→</button>
    <div><button onClick={() => scale(-.5)} aria-label="Zoom out">−</button><span>{list[i][1]}</span><button onClick={() => scale(.5)} aria-label="Zoom in">+</button><button onClick={() => setI(-1)}>Close</button></div>
  </div>
}

export function Cursor() {
  const ref = useRef()
  useEffect(() => {
    if (!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return
    let x = -99, y = -99, a = x, b = y, id
    let t
    const move = e => { x = e.clientX; y = e.clientY; const c = ref.current.classList
      c.add('moving'); clearTimeout(t); t = setTimeout(() => c.remove('moving'), 700)
      c.toggle('photo', !!e.target.closest('.magnify')); c.toggle('link', !!e.target.closest('a,button')) }
    const run = () => { a += (x-a)*.18; b += (y-b)*.18; ref.current.style.translate = `${a}px ${b}px`; id = requestAnimationFrame(run) }
    addEventListener('pointermove', move); run()
    return () => { cancelAnimationFrame(id); removeEventListener('pointermove', move) }
  }, [])
  return <div className="cursor" ref={ref} aria-hidden="true"><i /></div>
}

/* headings slide with the scroll, in both directions */
export function useHeadings() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const on = () => document.querySelectorAll('.about h2').forEach(h => {
      const t = Math.min(1, Math.max(0, (innerHeight - h.getBoundingClientRect().top) / (innerHeight * .55)))
      h.style.setProperty('--t', t)
    })
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  })
}

const Table = ({ rows }) => <dl>{rows.map(([a,b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>

export const Registration = () => <section><h2>Company highlights</h2><Table rows={[['Company CIN','U28939WB1972PTC028263'],['Registered office','69/1/2 Ashutosh Mukherjee Lane, Salkia, Howrah 711106'],['Category','Company limited by shares'],['Company type','Unlisted private'],['Directors','Current: 6'],['Incorporated','3-3-1972'],['Last AGM','29-9-2018'],['Balance sheet date','31-3-2018'],['Paid up capital','₹61,32,000'],['Status','Active'],['Open charges','₹9,00,00,000 (2 charges)']]} /></section>

function Form({ fields, message, file }) {
  const [sent, setSent] = useState(false)
  return <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
    {fields.map(([l,t]) => <input key={l} required type={t} placeholder={l} aria-label={l} />)}
    <textarea rows="4" placeholder={message} aria-label={message} />
    <label>{file} <input type="file" /></label>
    <button className="btn">Submit</button>
    {sent && <p role="status">Not sent: online sending isn’t connected yet. Please call 08047639167.</p>}
  </form>
}
const base = [['Your name','text'],['Mobile number','tel'],['Email','email']]

export function Jobs() {
  const [job, setJob] = useState(null)
  return <section><h2>Job vacancies</h2>
    {[['Job vacancy','We are looking for marketing managers for our pipes & valves division.'],['Marketing Manager','Please email to get further details on the requirement.'],['Plant Head','Please email to get further details.'],['Merchandiser','Merchandiser needed to handle export customers.']].map(([t,d]) => <article key={t}><h3>{t}</h3><div><p>{d}</p><button className="btn" onClick={() => setJob(t)}>Apply now</button></div></article>)}
    {job && <div className="modal" onClick={() => setJob(null)}><div role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}><h3>Job application: {job}</h3><Form fields={base} message="Covering letter" file="Attach your resume" /><button className="btn" onClick={() => setJob(null)}>Close</button></div></div>}
  </section>
}

export const Distributor = () => <section><h2>We are looking for distributors</h2><Form fields={[...base,['Company name','text'],['Total experience in business','text']]} message="Your message" file="Attachment" /></section>
