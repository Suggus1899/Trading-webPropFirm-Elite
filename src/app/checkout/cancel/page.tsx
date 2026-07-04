import Link from 'next/link';
import '../../document.css';

export default function CheckoutCancel() {
  return (
    <div className="document-container" style={{ textAlign: 'center', padding: '8rem 2rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
      <h1 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-outfit)', fontSize: '2.5rem', marginBottom: '1rem' }}>Pago Cancelado</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
        El proceso de pago ha sido cancelado o ha expirado. No se ha realizado ningún cargo ni hemos recibido criptomonedas.
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link href="/checkout" className="btn-primary" style={{ textDecoration: 'none' }}>
          Intentar de nuevo
        </Link>
        <Link href="/" className="btn-secondary" style={{ textDecoration: 'none' }}>
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}
