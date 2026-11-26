import { Link } from "react-router";
import Logo from "../components/Logo";

export default function LandingPage() {
  return (
    <div className="public-shell">
      <header className="public-header">
        <Link to="/" className="public-brand" aria-label="EduMatch, inicio"><Logo /><strong>Edu<span>Match</span></strong></Link>
        <nav aria-label="Navegación principal">
          <Link to="/quienes-somos">Quiénes somos</Link>
          <Link to="/login" className="public-button">Iniciar sesión →</Link>
        </nav>
      </header>
      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-copy">
            <p className="eyebrow">Aprendizaje entre estudiantes · ODS 4</p>
            <h1>Aprender juntos <span>nos lleva más lejos.</span></h1>
            <p>Conecta con estudiantes que pueden ayudarte a resolver dudas, comparte tus conocimientos y encuentra oportunidades para seguir aprendiendo.</p>
            <div className="hero-actions"><Link className="public-button" to="/login">Comenzar ahora →</Link><Link className="public-outline" to="/quienes-somos">Conoce el proyecto</Link></div>
          </div>
          <div className="hero-visual" aria-label="Conexión entre aprendiz y tutor">
            <div className="hero-grid" />
            <div className="match-card"><span className="match-icon red">A</span><div><small>Rol aprendiz</small><strong>Quiero aprender</strong><p>Encuentra apoyo en tus materias.</p></div></div>
            <div className="match-connection">↕ <span>Una conexión, dos oportunidades</span></div>
            <div className="match-card"><span className="match-icon green">T</span><div><small>Rol tutor</small><strong>Quiero compartir</strong><p>Ayuda a otros con lo que sabes.</p></div></div>
          </div>
        </section>
        <section className="landing-features" aria-label="Cómo funciona EduMatch">
          <article><span>01</span><h2>Publica tu duda</h2><p>Indica la materia y el tema en que necesitas apoyo.</p></article>
          <article><span>02</span><h2>Encuentra un tutor</h2><p>Conecta con compañeros dispuestos a compartir sus conocimientos.</p></article>
          <article><span>03</span><h2>Avancen juntos</h2><p>Colaboren para construir una comunidad de aprendizaje.</p></article>
        </section>
      </main>
      <footer className="public-footer"><span>© 2026 EduMatch · Proyecto escolar</span><div><Link to="/terminos">Términos</Link><Link to="/condiciones">Condiciones</Link></div></footer>
    </div>
  );
}
