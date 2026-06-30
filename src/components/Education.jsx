import Reveal from './Reveal.jsx'
import { educationMain, educationDiplomas } from '../data/education.js'

function Row({ r }) {
  return (
    <li className="edu-row">
      <span className="yr">{r.year}</span>
      <span className="it"><strong>{r.title}</strong><span>{r.sub}</span></span>
    </li>
  )
}

export default function Education() {
  return (
    <section className="section" id="educacion">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Formación</span>
          <h2>Educación &amp; certificaciones.</h2>
        </Reveal>
        <Reveal className="edu-grid">
          <div className="edu-col">
            <h3>Educación</h3>
            <ul className="edu-list">
              {educationMain.map((r, i) => <Row key={i} r={r} />)}
            </ul>
          </div>
          <div className="edu-col">
            <h3>Diplomados — MinTIC</h3>
            <ul className="edu-list">
              {educationDiplomas.map((r, i) => <Row key={i} r={r} />)}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
