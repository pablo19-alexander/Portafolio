import Reveal from './Reveal.jsx'
import { experience } from '../data/experience.js'
import { rich } from '../utils/richText.jsx'

export default function Experience() {
  return (
    <section className="section" id="experiencia">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Trayectoria</span>
          <h2>Experiencia profesional.</h2>
        </Reveal>
        <div className="timeline">
          {experience.map((e, i) => (
            <Reveal className="tl-item" key={i}>
              <div className="tl-date">
                {e.start} — {e.current ? <span className="now">{e.end}</span> : e.end}
              </div>
              <div>
                <div className="tl-role">{e.role}</div>
                <div className="tl-org"><b>{e.org}</b></div>
                <p className="tl-body">{rich(e.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
