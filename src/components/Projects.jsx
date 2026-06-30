import Reveal from './Reveal.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section className="section" id="proyectos">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Proyectos seleccionados</span>
          <h2>Cosas que he construido.</h2>
        </Reveal>
        <div className="projects">
          {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
        </div>
      </div>
    </section>
  )
}
