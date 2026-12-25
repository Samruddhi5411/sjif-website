import { createRoot } from 'react-dom/client'
import { useState, useEffect } from 'react'
import App from './App.jsx'
import About from './About.jsx'
import Header from './Header.jsx'
import Reviews from './Reviews.jsx'
import MapSection from './MapSection.jsx'
import { Contact, Footer } from './Contact.jsx'
import { Cursor, Zoom } from './Extra.jsx'
import './style.css'

const about = ['about-us','registration','board','jobs','distributor']
function Site() {
  const [page, setPage] = useState(location.hash.slice(1))
  useEffect(() => {
    const on = () => { setPage(location.hash.slice(1)); scrollTo({ top: 0, behavior: 'instant' }) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return <>
    <Header />
    <div key={page} className={'page ' + (page || 'top')}>
      {about.includes(page) ? <About tab={page} />
        : page === 'reviews' ? <Reviews />
        : page === 'map' ? <MapSection />
        : page === 'contact' ? <Contact />
        : <><App />{page !== 'products' && <><Reviews /><MapSection /><Contact /></>}</>}
    </div>
    <Footer />
    <Cursor /><Zoom />
  </>
}
createRoot(document.getElementById('root')).render(<Site />)
