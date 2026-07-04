import Link from 'next/link';
import '../../document.css';

export default function CheckoutSuccess() {
  return (
    <div className="document-container" style={{ textAlign: 'center', padding: '8rem 2rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
      <h1 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-outfit)', fontSize: '2.5rem', marginBottom: '1rem' }}>¡Pago Recibido!</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        Tu orden está siendo procesada. Si pagaste con criptomonedas, por favor espera unos minutos para que la red confirme la transacción.
      </p>
      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '8px', marginBottom: '3rem' }}>
        <h3>¿Qué sigue ahora?</h3>
        <p>Una vez que el pago se confirme totalmente, recibirás un correo electrónico con tus credenciales de la plataforma de trading para comenzar tu challenge.</p>
      </div>
      <Link href="/dashboard" className="btn-primary" style={{ textDecoration: 'none' }}>
        Ir al Panel de Control
      </Link>
    </div>
  );
}
