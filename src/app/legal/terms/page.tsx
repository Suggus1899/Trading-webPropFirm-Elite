import Link from 'next/link';
import '../../document.css';

export default function TermsAndConditions() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Términos y Condiciones</h1>
        <p>Última actualización: Julio 2026</p>
      </header>
      
      <div className="document-content">
        <h2>1. Introducción</h2>
        <p>Bienvenido a PropFirm Elite. Al acceder y utilizar nuestros servicios, simuladores de trading y plataformas de evaluación, aceptas estar sujeto a estos Términos y Condiciones ("Términos"). Si no estás de acuerdo con estos Términos, no debes utilizar nuestros servicios.</p>
        
        <h2>2. Naturaleza de los Servicios</h2>
        <p>PropFirm Elite proporciona un entorno de trading simulado. Los fondos virtuales proporcionados en tu cuenta de evaluación (Challenge) no tienen valor monetario real. No estás operando con dinero real en ningún mercado durante la fase de evaluación, y todas las operaciones son B-Book simuladas en servidores virtuales de mercado.</p>
        
        <h2>3. Eligibility (Elegibilidad)</h2>
        <p>Debes ser mayor de 18 años para utilizar nuestros servicios. Está estrictamente prohibido que residentes de jurisdicciones restringidas internacionalmente utilicen la plataforma (ej. países sancionados por la OFAC).</p>
        
        <h2>4. Prohibiciones</h2>
        <p>Los siguientes comportamientos resultarán en el cierre inmediato de la cuenta sin derecho a reembolso:</p>
        <ul>
          <li>Uso de cuentas por terceros (Account Sharing o Copytrading externo).</li>
          <li>Aprovecharse de la latencia o errores de data-feed de la plataforma.</li>
          <li>Arbitraje estadístico o High Frequency Trading (HFT) malicioso que sature los servidores.</li>
          <li>Trading en grupo (Collusion) o cobertura direccional entre múltiples cuentas.</li>
        </ul>
        
        <h2>5. Modificaciones a los Términos</h2>
        <p>Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios se notificarán por correo electrónico o a través de nuestro sitio web.</p>
      </div>
    </div>
  );
}
