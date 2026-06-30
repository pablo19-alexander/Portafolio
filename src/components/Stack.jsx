import Reveal from './Reveal.jsx'
import { stack } from '../data/stack.js'

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Herramientas</span>
          <h2>El stack con el que trabajo.</h2>
        </Reveal>
        <Reveal className="stack-grid">
          {stack.map((cell, i) => (
            <div className="stack-cell" key={i}>
              <h4>{cell.title}</h4>
              <ul>{cell.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
