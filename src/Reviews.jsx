import { useEffect, useState } from 'react'
const KEY = import.meta.env.VITE_GOOGLE_API_KEY
const PLACE_ID = 'ChIJdxBDjAZ4AjoRJS_SrBOkUuc'
const READ = `https://search.google.com/local/reviews?placeid=${PLACE_ID}`
const WRITE = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`
const stars = n => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n))

export default function Reviews() {
  const [place, setPlace] = useState(null), [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!KEY) return
    const load = async () => {
      try {
        const { Place } = await google.maps.importLibrary('places')
        const found = new Place({ id: PLACE_ID })
        await found.fetchFields({ fields: ['rating','userRatingCount','reviews'] })
        setPlace(found)
      } catch { setFailed(true) }
    }
    if (window.google?.maps) { load(); return }
    window.onMaps = load
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${KEY}&loading=async&callback=onMaps`
    s.onerror = () => setFailed(true)
    document.head.append(s)
  }, [])
  return <section id="reviews">
    <h2>Google reviews</h2>
    {place ? <>
      <p className="big">{place.rating} <span className="stars">{stars(place.rating)}</span> <small>{place.userRatingCount} Google ratings</small></p>
      <div className="quotes">{place.reviews?.map((r,i) => <blockquote key={i}>
        <span className="stars">{stars(r.rating)}</span><p>{r.text}</p>
        <cite><a href={r.authorAttribution.uri} target="_blank" rel="noreferrer">{r.authorAttribution.displayName}</a>, {r.relativePublishTimeDescription}</cite>
      </blockquote>)}</div>
    </> : <p>{failed ? 'Reviews couldn’t load. You can still read them on Google.' : 'See what customers say about us on Google.'}</p>}
    <a className="btn" target="_blank" rel="noreferrer" href={READ}>Read all reviews</a>{' '}
    <a className="btn" target="_blank" rel="noreferrer" href={WRITE}>Write a review</a>
  </section>
}
