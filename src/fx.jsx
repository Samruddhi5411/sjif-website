import { useEffect, useRef } from 'react'
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Sparks() {
  const ref = useRef()
  useEffect(() => {
    if (still()) return
    const c = ref.current, g = c.getContext('2d'); let id
    const size = () => { c.width = c.offsetWidth; c.height = c.offsetHeight }
    size(); addEventListener('resize', size)
    const make = () => ({ x: c.width * (.45 + Math.random() * .55), y: c.height + Math.random() * c.height, v: .6 + Math.random() * 1.8, r: Math.random() * 2 })
    const p = Array.from({ length: 70 }, make)
    const draw = () => {
      g.clearRect(0, 0, c.width, c.height)
      p.forEach(s => { s.y -= s.v; s.x += Math.sin(s.y / 40) * .5; if (s.y < 0) Object.assign(s, make(), { y: c.height })
        g.fillStyle = document.documentElement.dataset.theme === 'mono' ? `rgba(255,255,255,${s.y / c.height})` : `rgba(245,${150 + s.r * 30},46,${s.y / c.height})`; g.fillRect(s.x, s.y, s.r, s.r * 3) })
      id = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} className="sparks" />
}

/* Original artwork: a cast iron manhole cover that turns with scroll and tilts with the mouse */
export function Cover() {
  const ref = useRef()
  useEffect(() => {
    if (still()) return
    const el = ref.current, set = (k, v) => el.style.setProperty(k, v + 'deg')
    const move = e => { set('--ry', -12 + (e.clientX / innerWidth - .5) * 18); set('--rx', 8 - (e.clientY / innerHeight - .5) * 18) }
    const scroll = () => set('--spin', scrollY / 5)
    addEventListener('pointermove', move); addEventListener('scroll', scroll, { passive: true })
    return () => { removeEventListener('pointermove', move); removeEventListener('scroll', scroll) }
  }, [])
  return (
    <div className="cover" ref={ref} aria-hidden="true"><div className="turn"><svg viewBox="-200 -200 400 400">
      <defs>
        <radialGradient id="m" cx="35%" cy="30%"><stop offset="0" stopColor="#777b80"/><stop offset=".5" stopColor="#292b2e"/><stop offset="1" stopColor="#09090a"/></radialGradient>
        <pattern id="k" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect x="3" y="3" width="16" height="16" rx="2" fill="url(#m)" stroke="#000"/></pattern>
      </defs>
      <circle r="196" fill="url(#m)"/><circle r="168" fill="#111"/><circle r="164" fill="url(#k)"/>
      {Array.from({ length: 48 }, (_, i) => <rect key={i} x="-2" y="-190" width="4" height="14" fill="#c9cbce" opacity=".65" transform={`rotate(${i * 7.5})`}/>)}
      <circle r="78" fill="url(#m)" stroke="#000" strokeWidth="8"/>
      <text textAnchor="middle" y="15" fontSize="42" fontWeight="600" fill="#c9cbce">SJIF</text>
    </svg></div></div>
  )
}

export function useReveal() {
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .12 })
    document.querySelectorAll('.rv').forEach(el => o.observe(el))
    return () => o.disconnect()
  }, [])
}
