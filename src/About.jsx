import { img, facts } from './data.js'
import { useReveal } from './fx.jsx'
import { useState } from 'react'
import { Album, Registration, Jobs, Distributor, useHeadings } from './Extra.jsx'

const list = s => s.split('|')
const intro = [
 'Shree Jagannath Iron Foundry (P) Ltd. is amongst the leading manufacturers and suppliers of a diverse range of cast iron and ductile iron castings: manhole covers, fittings, valves and gratings. The primary group was established in 1972.',
 'Under the “JIF” brand, the company manufactures and exports sanitary castings (manhole covers, gratings, gullies, valve boxes) to South Africa, Botswana, UAE, Qatar, Oman and other European markets. The state-of-the-art facility undergoes regular upgradation to maximise productivity and extend our reach in the market. We can manufacture up to 24000 MT of grey iron and 10000 MT of ductile iron castings every year, with advanced testing facilities. There are 2 other foundries under the JIF Group (M/S Khaitan Iron Foundry Pvt. Ltd. and MBK Castings Pvt. Ltd.). We also cater to the Railways, Power, EPC, Steel and Real Estate sectors.',
 '“JIF” is also a well known brand for industrial valves such as sluice, butterfly, air and soft seated valves, made in a separate dedicated facility, from 50 mm to 2000 mm dia. We provide OEM service to valve manufacturers across the world, and make mild steel and cast iron sluice gates for agriculture.']
const sheet = [
 ['Basic information', [...facts.filter(f => /Nature|Employees|registration|Legal|turnover/.test(f[0])), ['Additional business','Factory / Manufacturing'],['Company CEO','Aayush Madhogaria'],['Key customers','India Valves (Cal) Pvt. Ltd., M.C. Roch and Co, Pelican Valves and Engg. Works'],['Registered address','P-200, Benaras Road, Netajigarh, Howrah 711108, West Bengal'],['Industry','PHED, Sanitary, Municipality, Railways, Water Works, Infrastructure'],['Quality certification','SSI registration (19/016/11/01040)'],['Promoters','Anil Kr. Madhogaria, Sunil Kr. Madhogaria'],['GST partners','Anilkumar, Sunil Kumar, Aayush, Sunita and Anita Madhogaria'],['Top export countries','Nepal, Qatar, USA, Bhutan, Saudi Arabia']]],
 ['Infrastructure', [['Location type','Semi-urban'],['Building','Permanent'],['Premises','15000 square feet'],['Space around','Front porch']]],
 ['Company USP', [['Competitive advantage','Experienced R&D department, large product line, good financial position and TQM, large production capacity']]],
 ['Statutory profile', [...facts.filter(f => /code|GST number|CIN/.test(f[0])), ['TAN','CALS1*****'],['UDYAM','UDYAM-WB-08-0036874']]],
 ['Payment and shipment', [['Payment modes','Cash, Cheque, Invoice, Online, Credit Card, Wire Transfer, RTGS'],['Shipment','By road']]]]
const gallery = [['Infrastructure & Team','office'],['Our Company Board','board'],['Our Testing Team (R&D)','lab'],['Manufacturing Unit','unit'],['Our Machinery','machine'],['Our Warehouse','stock'],['Manufacturing Facilities','furnace']]
const board = [
 ['Anil Madhogaria','Managing Director','SJIF’s biggest asset is the trust of our customers in India and across the world. Our founder’s lofty ideals are the bedrock on which the company was created, and his vision drives all our efforts.'],
 ['Sunil Madhogaria','Director, Finance','SJIF is a rare foundry which has been in operation for over 52 years and has withstood market and commodity volatility. Financial discipline lets us pass on price benefits to customers.'],
 ['Aayush Madhogaria','Director, Sales & Business Development','We have expanded across all key markets through quality and timely delivery. Commitment made to a customer is sacrosanct.'],
 ['Shreshth Madhogaria','Director, Operations','A keen focus on operations keeps us nimble, lean and efficient. Technological upgradation is paramount.'],
 ['Shubham Madhogaria','Director, Quality','Quality is paramount at every level, from raw materials to processes to people. SJIF never compromises on quality.']]
const markets = list('Vancouver|Houston|Ireland|Spain|Portugal|UK|Italy|Croatia|Germany|Poland|Romania|Russia|Iraq|Bahrain|Saudi Arabia|Kuwait|Qatar|UAE|Oman|Sri Lanka|Kenya|Tanzania|Zambia|Botswana|South Africa|Mozambique|Australia|New Zealand|Fiji')
const Chips = ({ items }) => <div className="tags">{items.map(x => <span key={x}>{x}</span>)}</div>

const tabs = [['about-us','About us'],['registration','Registration & directors'],['board','Board of directors'],['jobs','Job vacancies'],['distributor','Distributor enquiry']]

export default function About({ tab }) {
  useReveal(); useHeadings()
  return <>
    <main className="about">
      <nav className="tabs" aria-label="About us pages">{tabs.map(([h,t]) => <a key={h} href={'#'+h} aria-current={h === tab ? 'page' : undefined}>{t}</a>)}</nav>
      {tab === 'registration' && <Registration />}
      {tab === 'jobs' && <Jobs />}
      {tab === 'distributor' && <Distributor />}
      {tab === 'board' && <>
      <section><h2 className="rv">Board of directors</h2>{board.map(([n,r,q]) => <article className="rv" key={n}><div><h3>{n}</h3><small>{r}</small></div><p>{q}</p></article>)}</section>
      </>}
      {tab === 'about-us' && <>
      <section className="top">
        <h1><span className="line">About</span><span className="line">Shree Jagannath</span></h1>
        {intro.map(p => <p key={p} className="lead">{p}</p>)}
      </section>
      <section><h2 className="rv">Factsheet</h2>
        {sheet.map(([t, rows]) => <div key={t}><h3>{t}</h3><dl>{rows.map(([a,b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>)}
      </section>
      <section><h2 className="rv">Our team</h2>
        <div className="two"><img className="photo" src={img('team')} alt="SJIF directors" />
          <ul className="dots"><li>Mr. Aayush Madhogaria, Director (BD), is an MBA from IIM Kozhikode and handles business development, marketing, exports and product development.</li><li>Mr. Anil Madhogaria, a technocrat with over 40 years in the foundry industry, handles operations.</li><li>Mr. Sunil Madhogaria handles finance for all units in the JIF Group.</li><li>Mr. Shreshth Madhogaria handles operations and domestic sales.</li><li>SJIF has a team of 500+ experienced foundry professionals.</li></ul></div>
        <div className="two gap"><div><h3>Our vision</h3><p>To strive for excellence in all our areas of business and grow our markets globally while ensuring the growth of all stakeholders in the journey.</p></div>
          <div><h3>Our mission</h3><p>To maximise value creation for all stakeholders through innovative, cost-effective and superior quality products in domestic and global markets.</p></div></div>
      </section>
      <Album local={gallery} />
      <section><h2 className="rv">Major markets</h2><Chips items={markets} /></section>
      <section><h2 className="rv">Our founder</h2><div className="two"><img className="photo founder" src={img('founder')} alt="Late Shri Basant Lal Madhogaria" />
        <div><h3>Shri Basant Lal Madhogaria</h3><p>Our founder, the late Mr. Basant Lal Madhogaria, was a pioneer in the Eastern foundry industry of India and helped set up various other foundries. Still remembered for his benevolent and humble approach, he built a foundry against all obstacles with a vision that would justify much after his lifetime. He was known for his social and charitable efforts. An engineering genius without formal education, he had insights into foundry processes like no other.</p></div></div></section>
      <section><h2 className="rv">Quality assurance</h2>
        <p className="lead">Quality starts from the raw materials, which are tested rigorously in certified laboratories within and outside the company. We are an ISO 9001 certified company, approved by NSIC (a Govt. of India concern), and an SSI unit supplying reputed companies in India and abroad. Details of quality procedures and testing equipment are available on request.</p>
        <h3>Why us?</h3><p className="lead">A state-of-the-art facility, a well-trained team of experts and strict quality compliance have helped us earn the support of large customers.</p>
        <Chips items={list('Tailor made solutions|Quality assured products|Experienced professionals|Sophisticated infrastructure|Industry leading prices|Easy payment modes|Large distribution network')} />
      </section>
      <section><h2 className="rv">Certificates & awards</h2>
        <div className="grid certs">{[['ISO 9001 certificate','iso'],['Certificate of incorporation, 1972','coi'],['Udyam registration','udyam'],['Star Export House, Government of India','iec']].map(([t,k]) => <figure key={k} className="magnify"><img src={img(k)} alt={t} /><figcaption>{t}</figcaption></figure>)}</div>
        <ul className="dots"><li>Top MSME Exporter 2022 from Economic Times</li><li>Best MSME Award 2020 from BCCI, India</li><li>Young Foundry Entrepreneur Award to Mr. Aayush Madhogaria from the Indian Institute of Foundrymen (IIF)</li><li>Various other awards received by JIF Group companies</li></ul>
        <h3>Trade memberships</h3><Chips items={list('EEPC|FIEO|IFA|IIF|HFA|FCDA')} />
        <p className="gap"><a className="btn" href="#contact">Contact us</a></p>
      </section>
      </>}
    </main>
  </>
}
