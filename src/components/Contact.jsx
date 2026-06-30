import Reveal from './Reveal.jsx'
import { ExternalLink } from './icons.jsx'

export default function Contact() {
  return (
    <section className="section" id="contacto">
      <div className="wrap">
        <Reveal className="contact">
          <span className="eyebrow">Contacto</span>
          <h2>¿Tienes un proyecto en mente?</h2>
          <p>Escríbeme y hablemos. Estoy abierto a proyectos full-stack, software empresarial y colaboraciones.</p>
          <div className="contact-rows">
            <a className="c-row" href="mailto:pablo.pass1905@gmail.com">
              <span className="k">Email</span>
              <span className="v">pablo.pass1905@gmail.com <ExternalLink /></span>
            </a>
            <a className="c-row" href="https://github.com/pablo19-alexander" target="_blank" rel="noopener">
              <span className="k">GitHub</span>
              <span className="v">/pablo19-alexander <ExternalLink /></span>
            </a>
            <a className="c-row" href="https://www.linkedin.com/in/pablo-alexander-salazar-sanchez-78456b187/" target="_blank" rel="noopener">
              <span className="k">LinkedIn</span>
              <span className="v">Pablo Alexander Salazar <ExternalLink /></span>
            </a>
            <a className="c-row" href="tel:+573152417445">
              <span className="k">Teléfono</span>
              <span className="v">+57 315 241 7445 <ExternalLink /></span>
            </a>
            <div className="c-row">
              <span className="k">Ubicación</span>
              <span className="v">Neiva, Huila — Colombia</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
