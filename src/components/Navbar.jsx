import { useScrolled } from '../hooks/useScrolled.js'

export default function Navbar() {
  const scrolled = useScrolled()
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand"><span className="mono-mark">PS</span>pablo.salazar</a>
        <nav className="nav-links">
          <a href="#perfil">Perfil</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#stack">Stack</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#educacion">Formación</a>
          <a href="/Pablo-Salazar-CV.pdf" target="_blank" rel="noopener" className="nav-cv">CV ↓</a>
          <a href="#contacto" className="nav-cta">Contáctame</a>
        </nav>
      </div>
    </header>
  )
}
