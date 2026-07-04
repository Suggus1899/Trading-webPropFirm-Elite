import Link from 'next/link';
import '../../document.css';

export default function KYC() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Política de KYC / AML</h1>
        <p>Know Your Customer & Anti-Money Laundering</p>
      </header>
      
      <div className="document-content">
        <h2>1. Identificación del Cliente (KYC)</h2>
        <p>Para proteger nuestra plataforma y cumplir con las regulaciones internacionales, es un requisito estricto pasar el proceso KYC antes de que se apruebe tu cuenta financiada (Funded Account) y antes de procesar tu primer retiro.</p>
        <p>El proceso KYC requerirá que subas:</p>
        <ul>
          <li>Un documento de identidad válido emitido por el gobierno (Pasaporte, DNI, Licencia de Conducir).</li>
          <li>Un comprobante de domicilio reciente (Factura de servicios o extracto bancario con no más de 3 meses de antigüedad).</li>
          <li>Una selfie en vivo generada a través de nuestro socio proveedor de identidad.</li>
        </ul>
        
        <h2>2. Anti-Lavado de Dinero (AML)</h2>
        <p>PropFirm Elite se reserva el derecho de rechazar a cualquier cliente si sospecha que los fondos utilizados para comprar evaluaciones provienen de actividades ilícitas. Además:</p>
        <ul>
          <li>Los retiros (Payouts) de ganancias solo se enviarán a cuentas bancarias o billeteras de criptomonedas que estén a nombre del titular de la cuenta validada.</li>
          <li>No se permiten pagos a terceros bajo ninguna circunstancia.</li>
        </ul>
      </div>
    </div>
  );
}
