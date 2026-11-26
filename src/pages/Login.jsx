import { Link, useNavigate } from "react-router";
import Logo from "../components/Logo";

export default function Login() {
  const navigate = useNavigate();
  function handleSubmit(event) {
    event.preventDefault();
    // Práctica de navegación: no se autentica ni se guarda información del formulario.
    navigate("/dashboard");
  }
  return <div className="login-page"><div className="login-art"><div className="art-orb orb-one" /><div className="art-orb orb-two" /><div className="art-grid" /><div className="art-copy"><Logo light /><p className="eyebrow">CBTis 122 · Bachillerato</p><h1>Conecta tus metas con nuevas oportunidades.</h1><p>Una comunidad para aprender, compartir y avanzar juntos.</p></div></div><main className="login-card"><div className="login-heading"><div className="mobile-login-logo"><Logo /></div><p className="eyebrow">EduMatch · CBTis 122</p><h2>Inicia sesión</h2><p>Accede a tu comunidad de bachillerato.</p></div><form onSubmit={handleSubmit} noValidate><label>Correo electrónico<input type="email" autoComplete="off" placeholder="tu@correo.com" /></label><label>Contraseña<input type="password" autoComplete="new-password" placeholder="••••••••" /></label><button className="primary-button" type="submit">Iniciar sesión <span>→</span></button></form><div className="demo-hint"><strong>Acceso de práctica</strong><span>No se validan ni almacenan el correo o la contraseña. Usa datos ficticios.</span></div><Link className="return-link" to="/">← Volver al inicio</Link></main></div>;
}
