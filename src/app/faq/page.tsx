import Link from 'next/link';
import '../document.css';

export default function FAQ() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Centro de Ayuda / FAQs</h1>
        <p>Preguntas frecuentes</p>
      </header>
      
      <div className="document-content">
        <h2>General</h2>
        <h3>¿Qué es PropFirm Elite?</h3>
        <p>Somos una firma de fondeo que busca y financia a traders consistentes alrededor del mundo. Proveemos el capital, tú pones la habilidad, y dividimos las ganancias.</p>
        
        <h3>¿En qué países operan?</h3>
        <p>Aceptamos traders de la mayoría de países, con excepción de aquellos sancionados por la OFAC (como Corea del Norte, Irán, Siria, etc.).</p>

        <h2>Evaluación (Challenge)</h2>
        <h3>¿Tienen un tiempo límite para pasar el challenge?</h3>
        <p>No, nuestras evaluaciones no tienen límite de tiempo máximo. Puedes tomarte todo el tiempo que necesites siempre que respetes los límites de pérdida diaria y el trailing drawdown.</p>
        
        <h3>¿Puedo mantener operaciones durante el fin de semana?</h3>
        <p>No. Todas las operaciones deben ser cerradas el viernes antes del cierre del mercado (4:59 PM EST). Dejar posiciones abiertas durante el fin de semana resultará en un soft-breach (cierre de operación) o fallo de la cuenta, dependiendo del plan.</p>
        
        <h2>Pagos y Retiros (Payouts)</h2>
        <h3>¿Cuándo puedo solicitar mi primer retiro?</h3>
        <p>Tu primer retiro estará disponible 14 días calendario después de realizar tu primera operación en la cuenta financiada (Funded Account).</p>
        
        <h3>¿Por qué métodos puedo retirar mis ganancias?</h3>
        <p>Procesamos retiros principalmente a través de criptomonedas (USDT TRC20/ERC20, Bitcoin) para mayor rapidez internacional. También ofrecemos retiros bancarios mediante Deel en algunos países.</p>
      </div>
    </div>
  );
}
