import Link from 'next/link';
import '../../document.css';

export default function RefundsPolicy() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Política de Reembolsos</h1>
        <p>Última actualización: Julio 2026</p>
      </header>
      
      <div className="document-content">
        <h2>1. Política General</h2>
        <p>En PropFirm Elite, nuestra política de reembolsos está diseñada para ser clara y transparente. Dado que nuestros servicios otorgan acceso inmediato a plataformas de software y data en vivo, nos adherimos a políticas estrictas.</p>
        
        <h2>2. Antes de Operar (No ejecutado)</h2>
        <p>Si has adquirido un plan de evaluación y <strong>no has colocado ninguna operación</strong> en la cuenta, tienes derecho a solicitar un reembolso completo dentro de los primeros 14 días a partir de la fecha de compra.</p>
        
        <h2>3. Cuentas Operadas</h2>
        <p><strong>Bajo ninguna circunstancia</strong> se emitirán reembolsos si el usuario ha iniciado sesión y colocado al menos una orden (ejecutada o cancelada) en la plataforma de trading asignada.</p>
        
        <h2>4. Reembolso por Cuenta Fondeada (Refund on Passed Challenge)</h2>
        <p>Si pasas tu evaluación y firmas el contrato de cuenta financiada (Funded Account), se te reembolsará la cuota inicial de inscripción (Challenge Fee) junto con tu primer retiro de ganancias (Payout) aprobado. Este reembolso no aplica si violas las reglas de la cuenta financiada antes de tu primer retiro.</p>
        
        <h2>5. Disputas de Pago (Chargebacks)</h2>
        <p>Cualquier disputa de pago no justificada (chargeback) ante tu banco o tarjeta de crédito resultará en el cierre permanente e irrevocable de todas tus cuentas, así como la inclusión en nuestra lista negra internacional (banning network compartido con otras Prop Firms).</p>
      </div>
    </div>
  );
}
