import Link from 'next/link';
import '../document.css';

export default function AffiliatesPublic() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Programa de Afiliados</h1>
        <p>Gana comisiones promocionando PropFirm Elite</p>
      </header>
      
      <div className="document-content">
        <h2>Únete a nuestra red</h2>
        <p>Ofrecemos uno de los programas de afiliados más atractivos en el sector del Prop Trading. Gana dinero recomendando a traders talentosos a nuestra plataforma.</p>
        
        <h3>Estructura de Comisiones</h3>
        <ul>
          <li><strong>Tier 1:</strong> Gana 10% por cada evaluación comprada usando tu enlace.</li>
          <li><strong>Tier 2 (Para influenciadores):</strong> Gana hasta 15% por venta tras superar las 50 referencias mensuales.</li>
        </ul>
        
        <h3>¿Cómo funciona?</h3>
        <p>Una vez te registres en tu dashboard de cliente, podrás ir a la sección "Programa de Afiliados" y solicitar tu enlace único. Podrás retirar tus comisiones mediante criptomonedas (USDT/BTC) cuando alcances el mínimo de $50.</p>
        
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <Link href="/dashboard/affiliates" className="btn-primary" style={{ textDecoration: 'none' }}>
            Ir a mi Panel de Afiliado
          </Link>
        </div>
      </div>
    </div>
  );
}
