import Reveal from './Reveal.jsx'
import { glyphs } from './icons.jsx'
import { rich } from '../utils/richText.jsx'

export default function ProjectCard({ p }) {
  const Glyph = glyphs[p.glyph]
  return (
    <Reveal as="article" className="project">
      <div className="p-left">
        <span className="p-type">{p.type}</span>
        <h3 className="p-title">{p.title}</h3>
        <p className="p-summary">{p.summary}</p>
        <div className="p-glyph" aria-hidden="true">{Glyph && <Glyph />}</div>
      </div>
      <div className="p-right">
        <p className="p-desc">{rich(p.desc)}</p>
        <div className="p-meta">
          <span className="p-role"><b>Rol:</b> {p.role}</span>
          <div className="tags">
            {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
