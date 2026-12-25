import { useState } from 'react'
const LAT = 22.60991, LNG = 88.311828
const ADDRESS = 'Shree Jagannath Iron Foundry, P200 Benaras Road, Netajigarh, Howrah 711106, West Bengal'
const PREVIEW = import.meta.env.VITE_PREVIEW === '1'

export default function MapSection() {
  const [type, setType] = useState('m'), [zoom, setZoom] = useState(16)
  const [from, setFrom] = useState(''), [note, setNote] = useState('')
  const route = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}&destination_place_id=ChIJdxBDjAZ4AjoRJS_SrBOkUuc` + (from ? `&origin=${encodeURIComponent(from)}` : '')
  const distance = () => {
    if (!navigator.geolocation) return setNote('Location isn’t available here. Type your starting point instead.')
    setNote('Finding your location…')
    navigator.geolocation.getCurrentPosition(({ coords: c }) => {
      const r = Math.PI / 180
      const a = Math.sin((LAT - c.latitude)*r/2)**2 + Math.cos(LAT*r) * Math.cos(c.latitude*r) * Math.sin((LNG - c.longitude)*r/2)**2
      setNote(`You are about ${Math.round(12742 * Math.asin(Math.sqrt(a)))} km from the foundry in a straight line.`)
      setFrom(`${c.latitude},${c.longitude}`)
    }, () => setNote('Location wasn’t shared. Type your starting point instead.'))
  }
  const copy = () => navigator.clipboard?.writeText(ADDRESS).then(() => setNote('Address copied.'), () => setNote(ADDRESS))
  const Chip = ({ on, set, children }) => <button className={'chip' + (on ? ' on' : '')} aria-pressed={on} onClick={set}>{children}</button>
  return <section id="visit">
    <h2>Find the foundry</h2>
    <div className="mapwrap">
      <div className="mapbox">
        {PREVIEW
          ? <div className="radar"><i /><i /><i /><b /><p>P200 Benaras Road, Howrah<br />The live Google Map appears when the site is hosted.</p></div>
          : <iframe title="Map to the foundry" loading="lazy" src={`https://maps.google.com/maps?q=${LAT},${LNG}&t=${type}&z=${zoom}&output=embed`} />}
      </div>
      <div className="panel">
        {!PREVIEW && <div><Chip on={type==='m'} set={() => setType('m')}>Map</Chip><Chip on={type==='k'} set={() => setType('k')}>Satellite</Chip>
          <Chip set={() => setZoom(z => Math.min(20, z+1))}>Zoom in</Chip><Chip set={() => setZoom(z => Math.max(5, z-1))}>Zoom out</Chip></div>}
        <input placeholder="Your starting point" aria-label="Your starting point" value={from} onChange={e => setFrom(e.target.value)} />
        <a className="btn" href={route} target="_blank" rel="noreferrer">Get directions</a>
        <div><Chip set={distance}>How far am I?</Chip><Chip set={copy}>Copy address</Chip></div>
        <p role="status">{note}</p>
      </div>
    </div>
  </section>
}
