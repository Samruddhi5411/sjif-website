import { useEffect, useRef, useState } from 'react'
import { img } from './data.js'

/* 0 → 1 as the element travels through the screen */
function useProgress() {
  const ref = useRef(), [p, set] = useState(0)
  useEffect(() => {
    const on = () => { const r = ref.current.getBoundingClientRect(); set(Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)))) }
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return [ref, p]
}

export function Ribbons() {
  const rows = [['Manhole Covers','Industrial Valves','Flanged Pipes','Pipe Fittings'], ['Gratings','Surface Boxes','Counterweights','Standard Weights']]
  return <div className="ribbons">{rows.map((r,i) => <div key={i} className="ribbon"><div>{[...r,...r,...r,...r].map((t,j) => <span key={j}>{t}<i /></span>)}</div></div>)}</div>
}

export function Expand() {
  const [ref, p] = useProgress()
  const k = Math.min(1, p * 2)
  return <div className="expand" ref={ref}>
    <div style={{ clipPath: `inset(${18 - 18*k}% ${24 - 24*k}% round ${40 - 40*k}px)` }}>
      <img src={img('frp')} alt="Industrial FRP grating walkway" style={{ transform: `scale(${1.35 - p*.3})` }} />
    </div>
    <h2>Manufacturers & Exporters</h2>
  </div>
}

export function LitText({ children }) {
  const [ref, p] = useProgress()
  const words = children.split(' ')
  return <p ref={ref} className="statement">{words.map((w,i) => <span key={i} style={{ opacity: (p - .15) * 2.4 > i / words.length ? 1 : .15 }}>{w} </span>)}</p>
}
