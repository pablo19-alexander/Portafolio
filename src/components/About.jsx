import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section className="section" id="perfil">
      <div className="wrap">
        <Reveal className="about-grid">
          <div>
            <span className="eyebrow">Perfil</span>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2>Backend robusto, frontend a la medida.</h2>
            </div>
            <div className="about-body" style={{ marginTop: '1.8rem' }}>
              <p>Soy desarrollador <strong>.NET y full-stack</strong>. Hoy lidero el proyecto <strong>ARSYS-TDH</strong>, un ERP para empresas de transporte de carga, y en paralelo construyo productos propios y para clientes.</p>
              <p>Me muevo cómodo entre el backend —<strong>.NET, C#, SQL Server</strong>— y el frontend —<strong>React, Angular, Tailwind</strong>—, y disfruto los retos donde el negocio es complejo: facturación electrónica, manifiestos, normatividad <strong>DIAN / RNDC</strong> y datos en tiempo real.</p>
            </div>
          </div>
          <div className="stat-rail">
            <div className="stat"><span className="num">5</span><span className="lbl">años como desarrollador .NET</span></div>
            <div className="stat"><span className="num">8º</span><span className="lbl">semestre de Ingeniería de Software</span></div>
            <div className="stat"><span className="num">ERP</span><span className="lbl">líder de proyecto ARSYS-TDH</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
