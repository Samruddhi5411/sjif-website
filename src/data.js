const files = import.meta.glob('./img/*.jpg', { eager: true, import: 'default' })
// Larger copies of the sjif.in product photos; the bundled file is used if one fails to load
const P = 'https://5.imimg.com/data5/SELLER/Default/'
const large = {
 gear: '2025/9/548628393/KQ/DK/VB/1600315/gearbox-housing-castings',
 di: '2025/9/546842306/WX/TM/YI/1600315/ductile-iron-gully-grating',
 valve: '2025/9/548635208/PQ/CB/GN/1600315/resilient-seated-gate-valve',
 ci: '2025/9/547725225/QQ/DS/LG/1600315/cast-iron-manhole-cover-500-mm',
 orn: '2025/3/493193032/FL/VH/UL/1600315/cast-iron-railing',
 ss: '2025/9/547729115/UE/MY/SP/1600315/ss-recessed-manhole-cover',
 frp: '2025/9/547779136/HI/SS/XS/1600315/industrial-frp-grating' }
const jpeg = ['di','ci','ss','frp']
const backup = new Map()
export const img = k => {
  const local = files[`./img/${k}.jpg`]
  if (import.meta.env.VITE_PREVIEW === '1' || !large[k]) return local
  const url = `${P}${large[k]}-1000x1000.${jpeg.includes(k) ? 'jpeg' : 'jpg'}`
  backup.set(url, local)
  return url
}
addEventListener('error', e => { const b = backup.get(e.target.src); if (b) e.target.src = b }, true)
export const featured = [['SS Recessed Manhole Cover','ss'],['Industrial FRP Grating','frp'],['OPVC DI Fitting','opvc'],['Ductile Iron Gully Grating','di'],['Resilient Seated Gate Valve','valve'],['Cast Iron Manhole Cover 500 mm','ci']]
export const range = [
 ['Engineering Castings','gear',['Agricultural CI Casting','Gearbox Housing Castings','Cast Iron Scrap']],
 ['Ductile Iron Manhole Covers','di',['Ductile Iron Gully Grating','EN 124 Ductile Iron Manhole Cover','Ductile Iron Hinged Gully Grating']],
 ['Valves','valve',['Resilient Seated Gate Valve','DI Resilient Soft Seated Gate Valves','Cast Iron Foot Valves']],
 ['Ornamental Castings','orn',['Cast Iron Spiral Staircase','Cast Iron Railing','Cast Iron Bollard']],
 ['Cast Iron Manhole Covers','ci',['Cast Iron Manhole Cover 500 mm','Cast Iron Round Gratings']],
 ['Steel Gratings','steel',['SS Recessed Manhole Cover','Steel Recessed Cover','L Shape Parapet Scupper Roof Drain']],
 ['Pipes & Pipe Fittings','opvc',['Cast Iron Pipe','Cast Iron Bend','OPVC DI Fitting']],
 ['FRP Products','frp',['Industrial FRP Grating']]]
export const facts = [['Nature of business','Manufacturer'],['Employees','101 to 500'],['GST registration','01-07-2017'],['Legal status','Limited Company'],['Annual turnover','₹25–100 Cr'],['Import export code','0213017954'],['GST number','19AAECS7445Q1ZH'],['CIN','U28939WB1972PTC028263']]
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=22.60991,88.311828'
