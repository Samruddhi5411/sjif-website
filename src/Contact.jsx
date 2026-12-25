import { useState } from 'react'
import { directions } from './data.js'

export function Contact() {
  const [sent, setSent] = useState(false)
  return <>
    <section id="contact">
      <h2>Contact us</h2>
      <div className="two">
        <address>
          <p>Aayush Madhogaria, Director</p>
          <p>Shree Jagannath Iron Foundry Private Limited<br />P200 Benaras Road, Netajigarh, Howrah 711106, West Bengal, India</p>
          <p><a href="tel:08047639167">08047639167</a></p>
          <a className="btn" href={directions} target="_blank" rel="noreferrer">Get directions</a>
        </address>
        <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
          <input required type="tel" placeholder="Mobile number" /><input required placeholder="Your name" />
          <textarea required rows="4" placeholder="Describe your requirement" />
          <button className="btn">Submit</button>
          {sent && <p role="status">Online sending isn’t connected yet. Please call 08047639167.</p>}
        </form>
      </div>
    </section>

  </>
}
export const Footer = () => <footer>© Shree Jagannath Iron Foundry Private Limited. All Rights Reserved (<a href="https://www.indiamart.com/terms-of-use.html" target="_blank" rel="noreferrer">Terms of Use</a>)<br />
      Developed and managed by <a href="https://corporate.indiamart.com/" target="_blank" rel="noreferrer">IndiaMART InterMESH Ltd.</a></footer>
