import Link from 'next/link';
import '../../document.css';

export default function PrivacyPolicy() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Política de Privacidad</h1>
        <p>Última actualización: Julio 2026</p>
      </header>
      
      <div className="document-content">
        <h2>1. Información que recopilamos</h2>
        <p>Recopilamos información personal que nos proporcionas directamente al registrarte en nuestros servicios, incluyendo:</p>
        <ul>
          <li>Nombre completo y dirección de correo electrónico.</li>
          <li>Información de pago (manejada de forma segura por nuestros proveedores de pago como Stripe y Coinbase Commerce).</li>
          <li>Información de identificación para el proceso KYC (Conoce a tu Cliente) que puede incluir pasaportes o IDs de gobierno.</li>
        </ul>
        
        <h2>2. Cómo usamos tu información</h2>
        <p>Utilizamos tu información para:</p>
        <ul>
          <li>Proveer, mantener y mejorar la plataforma de evaluación y copytrading.</li>
          <li>Procesar tus transacciones y enviarte las credenciales de tus cuentas de trading.</li>
          <li>Cumplir con obligaciones legales de Anti Lavado de Dinero (AML).</li>
          <li>Enviarte notificaciones importantes y material de marketing (del cual puedes darte de baja).</li>
        </ul>
        
        <h2>3. Compartir tu información</h2>
        <p>No vendemos tu información personal a terceros. Podemos compartir tu información con proveedores de servicios de confianza (como plataformas de trading, ej. Tradovate, o empresas de verificación de identidad KYC).</p>
        
        <h2>4. Seguridad de los Datos</h2>
        <p>Implementamos medidas técnicas y organizacionales para proteger tus datos contra acceso no autorizado, pérdida o destrucción.</p>
      </div>
    </div>
  );
}
