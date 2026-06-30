import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { ArrowRight, Download, Github, Linkedin, Check } from './icons.jsx'

const specs = [
  ['Backend & APIs — ', '.NET 8 · C#'],
  ['Frontend a la medida — ', 'React · Angular'],
  ['Sistemas empresariales / ', 'ERP'],
  ['Bases de datos — ', 'SQL Server'],
  ['Tiempo real — ', 'SignalR · Firebase'],
]

const chips = ['C#', '.NET 8', '.NET MVC', 'React', 'Angular', 'JavaScript', 'SQL Server', 'MySql', 'PostgreSQL ',   'Entity Framework', 'DevExpress', 'Tailwind', 'Firebase', 'Python', 'Java', 'Git']

const nodes = [
  [40, 500, '1.0s'], [250, 380, '1.4s'], [430, 440, '1.9s'],
  [640, 250, '2.4s'], [850, 330, '2.9s'], [1080, 150, '3.3s'],
]

export default function Hero() {
  const reduced = useReducedMotion()
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <svg viewBox="0 0 1200 620" xmlns="http://www.w3.org/2000/svg">
          <path id="route" className="route-line" d="M40 500 L 250 380 L 430 440 L 640 250 L 850 330 L 1080 150 L 1180 210" />
          <g className="route-glow">
            {nodes.map(([cx, cy, d], i) => (
              <circle key={i} className="route-node" cx={cx} cy={cy} r="5" style={{ animationDelay: d }} />
            ))}
          </g>
          {!reduced && (
            <circle id="pulse" r="4" fill="#E4C45A" className="route-glow">
              <animateMotion dur="4.5s" repeatCount="indefinite" begin="3.4s" rotate="auto">
                <mpath href="#route" />
              </animateMotion>
            </circle>
          )}
        </svg>
      </div>

      <div className="wrap hero-grid">
        <div className="hero-left">
          <span className="status"><span className="dot" />Neiva · Colombia — Disponible para proyectos</span>
          <h1 className="hero-name">Pablo Alexander <span className="thin">Salazar Sanchez</span></h1>
          <p className="hero-role">Ingeniero de software · Full-stack &amp; sistemas empresariales</p>
          <p className="hero-tagline">Construyo software que mueve operaciones reales: desde un ERP de transporte de carga en producción hasta marketplaces, plataformas de pedidos y apps de movilidad en tiempo real.</p>
          <div className="hero-cta">
            <a href="#proyectos" className="btn btn-primary">Ver proyectos <ArrowRight /></a>
            <a href="/Pablo-Salazar-CV.pdf" target="_blank" rel="noopener" className="btn btn-ghost"><Download /> Descargar CV</a>
            <a href="https://github.com/pablo19-alexander" target="_blank" rel="noopener" className="btn btn-ghost"><Github /> GitHub</a>
            <a href="https://www.linkedin.com/in/pablo-alexander-salazar-sanchez-78456b187/" target="_blank" rel="noopener" className="btn btn-ghost"><Linkedin /> LinkedIn</a>
          </div>
          <span className="scroll-cue"><span className="bar" />Scroll</span>
        </div>

        <aside className="hero-right">
          <div className="hero-card">
            <span className="card-label">// Especialidad</span>
            <ul className="spec-list">
              {specs.map(([t, b], i) => (
                <li key={i}><Check /><span>{t}<b>{b}</b></span></li>
              ))}
            </ul>
            <div className="card-div" />
            <span className="card-label">// Stack</span>
            <div className="card-chips">
              {chips.map((c) => <span key={c} className="tag">{c}</span>)}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
