import { useState, useEffect, useRef } from 'react'
import { img, featured, range, facts, directions } from './data.js'
import { Sparks, Cover, useReveal } from './fx.jsx'
import { Ribbons, Expand, LitText } from './Motion.jsx'

export default function App() {
  const [open, setOpen] = useState(null)
  const [q, setQ] = useState('')
  const [hover, setHover] = useState(0)
  const [lit, setLit] = useState([])
  useReveal()
  const rail = useRef()
  const [pos, setPos] = useState(0)
  const slide = d => rail.current.scrollBy({ left: d * rail.current.clientWidth * .8, behavior: 'smooth' })
  const shown = range.filter(([n,, l]) => (n + l.join()).toLowerCase().includes(q.toLowerCase()))
  return <>

    <div className="hero" id="top">
      <Cover /><Sparks />
      <h1>{['Manufacturers','& exporters of','engineering','castings'].map((t,i) => <span className="line" key={t}><span style={{ animationDelay: `${.2 + i * .14}s` }}>{t}</span></span>)}</h1>
      <a className="paren" href="#contact">Send enquiry</a>
    </div>


    <section>
      <h2 className="rv">Featured products</h2>
      <div className="rail" ref={rail} onScroll={e => { const t = e.currentTarget; setPos(t.scrollLeft / (t.scrollWidth - t.clientWidth || 1)) }}>{featured.map(([n,k]) => <button key={n} className="tile rv" data-lit={lit.includes(k) || undefined} onClick={() => lit.includes(k) || matchMedia('(hover:hover)').matches ? setOpen([n,k]) : setLit([...lit, k])}><img src={img(k)} alt="" /><span>{n}</span></button>)}</div>
      <div className="controls"><div className="track"><i style={{ left: `${pos * 75}%` }} /></div>
        <button onClick={() => slide(-1)} aria-label="Previous products">←</button><button onClick={() => slide(1)} aria-label="Next products">→</button></div>
    </section>

    <Ribbons />
    <Expand />

    <section id="about">
      <LitText>Cast iron and ductile iron manhole covers, industrial valves, flanged pipes, pipe fittings, butterfly valves, air valves, soft seated gate valves, counterweights, standard weights, gratings and surface boxes.</LitText>
      <p><a className="btn" href="#about-us">More about us</a></p>
      <dl>{facts.map(([a,b]) => <div className="rv" key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    </section>

    <section id="range">
      <h2 className="rv">Product range</h2>
      <input type="search" placeholder="Search products" aria-label="Search products" value={q} onChange={e => setQ(e.target.value)} />
      <div className="range">
        <div className="preview"><img key={hover} src={img(range[hover][1])} alt={range[hover][0]} /></div>
        <ul>{shown.map(r => { const i = range.indexOf(r); return <li key={r[0]} className={i === hover ? 'on' : ''} onMouseEnter={() => setHover(i)}>
          <button className="name" aria-pressed={i === hover} onClick={() => setHover(i)}>{r[0]}</button>
          <button className="all" onClick={() => setOpen(r)}>View all</button></li> })}
          {!shown.length && <li>No products match. Try another word.</li>}</ul>
      </div>
    </section>




    {open && <div className="modal" onClick={() => setOpen(null)}><div role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
      <img src={img(open[1])} alt="" /><h3>{open[0]}</h3>
      {open[2]?.map(x => <p key={x}>{x}</p>)}
      <a className="btn" href="#contact" onClick={() => setOpen(null)}>Enquire</a> <button className="btn" onClick={() => setOpen(null)} autoFocus>Close</button>
    </div></div>}
  </>
}
