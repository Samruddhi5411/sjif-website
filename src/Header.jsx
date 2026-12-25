import { useState } from 'react'
import { img } from './data.js'

export default function Header() {
  const [menu, setMenu] = useState(false)
  return <header>
    <a href="#top" className="brand"><img src={img('logo')} alt="SJIF logo" />Shree Jagannath</a>
    <nav id="menu" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>{[['Home','top'],['About us','about-us'],['Products','products'],['Reviews','reviews'],['Map','map'],['Contact us','contact']].map(([t,h]) => <a key={h} href={'#'+h}>{t}</a>)}</nav>
    <button className="burger" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
    <div className="cta"><a className="pill" href="tel:08047639167">Call 08047639167</a></div>
  </header>
}
