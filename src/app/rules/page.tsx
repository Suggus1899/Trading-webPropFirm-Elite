import Link from 'next/link';
import '../document.css';

export default function Rules() {
  return (
    <div className="document-container">
      <Link href="/" className="back-btn">&larr; Volver al Inicio</Link>
      <header className="document-header">
        <h1>Reglas de Evaluación</h1>
        <p>El camino hacia tu cuenta financiada</p>
      </header>
      
      <div className="document-content">
        <h2>1. Drawdown Máximo Final (Trailing Drawdown)</h2>
        <p>El drawdown máximo se calcula al final del día (End of Day). Si el balance de tu cuenta cae por debajo de este nivel de seguridad, la cuenta fallará automáticamente.</p>
        
        <h2>2. Límite de Pérdida Diaria (Daily Loss Limit)</h2>
        <p>No debes exceder el límite de pérdida diaria en ningún momento del día de trading (Intraday). Esto se calcula con base en tu balance al final del día anterior (5:00 PM EST).</p>
        
        <h2>3. Regla de Consistencia (30%)</h2>
        <p>Buscamos traders consistentes. Ningún día individual puede representar más del 30% del objetivo de ganancias total. Si consigues una ganancia excepcional en un día, simplemente deberás seguir operando hasta que otros días rentables reduzcan el peso porcentual de ese día único por debajo del 30%.</p>

        <h2>4. Regla de Noticias Macroeconómicas</h2>
        <p>Está estrictamente prohibido operar 2 minutos antes y 2 minutos después de la publicación de noticias de impacto extremo (etiquetadas como rojas en los calendarios económicos estándar, como FOMC, CPI, NFP).</p>
        
        <h2>5. Días Mínimos de Trading</h2>
        <p>Para aprobar tu evaluación debes operar un mínimo de 5 días de trading válidos. Un día de trading es aquel en el que colocas al menos una operación significativa.</p>
      </div>
    </div>
  );
}
