"use client";

import { useState } from 'react';
import Link from 'next/link';
import './checkout.css';

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    country: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === 'crypto') {
      setIsLoading(true);
      try {
        const res = await fetch('/api/v1/payments/crypto/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            planId: 'plan-50k',
            name: `${formData.name} ${formData.lastName}`,
            email: formData.email,
            country: formData.country,
          }),
        });
        
        const data = await res.json();
        
        if (data.success && data.data.hostedUrl) {
          window.location.href = data.data.hostedUrl;
        } else {
          alert('Error al inicializar el pago con criptomonedas: ' + (data.error || 'Unknown error'));
        }
      } catch (err) {
        console.error(err);
        alert('Ocurrió un error al procesar la solicitud.');
      } finally {
        setIsLoading(false);
      }
    } else {
      // Logic for Stripe
      alert('Pago con tarjeta de crédito aún no implementado en esta demo.');
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-wrapper">
        <header className="checkout-header">
          <div className="logo">
            <h2>PropFirm Elite</h2>
          </div>
          <Link href="/" className="back-link">&larr; Volver a Planes</Link>
        </header>

        <div className="checkout-content">
          <div className="checkout-form-section">
            <h1>Finaliza tu Compra</h1>
            <p className="subtitle">Estás a un paso de comenzar tu evaluación de fondeo.</p>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>Datos Personales</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre</label>
                    <input type="text" name="name" placeholder="Tu nombre" required value={formData.name} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label>Apellido</label>
                    <input type="text" name="lastName" placeholder="Tu apellido" required value={formData.lastName} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Correo Electrónico</label>
                  <input type="email" name="email" placeholder="trader@ejemplo.com" required value={formData.email} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label>País</label>
                  <select name="country" required value={formData.country} onChange={handleInputChange}>
                    <option value="">Selecciona tu país</option>
                    <option value="AR">Argentina</option>
                    <option value="CO">Colombia</option>
                    <option value="MX">México</option>
                    <option value="ES">España</option>
                    <option value="US">Estados Unidos</option>
                  </select>
                </div>
              </div>

              <div className="form-section">
                <h3>Método de Pago</h3>
                <div className="payment-methods">
                  <label className={`payment-method ${paymentMethod === 'card' ? 'active' : ''}`}>
                    <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                    <span>Tarjeta de Crédito / Débito (Stripe)</span>
                  </label>
                  <label className={`payment-method ${paymentMethod === 'crypto' ? 'active' : ''}`}>
                    <input type="radio" name="payment" value="crypto" checked={paymentMethod === 'crypto'} onChange={() => setPaymentMethod('crypto')} />
                    <span>Criptomonedas (USDT, BTC)</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn-primary full-width checkout-btn" disabled={isLoading}>
                {isLoading ? 'Redirigiendo...' : 'Proceder al Pago Seguro'}
              </button>
            </form>
          </div>

          <aside className="order-summary">
            <h3>Resumen del Pedido</h3>
            <div className="summary-card">
              <div className="summary-item">
                <span>Plan Seleccionado</span>
                <strong>Challenge $50,000</strong>
              </div>
              <div className="summary-item">
                <span>Plataforma</span>
                <span>Tradovate</span>
              </div>
              
              <div className="add-ons">
                <h4>Extensiones (Add-ons)</h4>
                <label className="add-on-item">
                  <input type="checkbox" />
                  <span>+2% Drawdown Máximo (+15%)</span>
                </label>
                <label className="add-on-item">
                  <input type="checkbox" />
                  <span>Sin regla de consistencia (+20%)</span>
                </label>
              </div>

              <div className="discount-code">
                <input type="text" placeholder="Código de descuento" />
                <button type="button">Aplicar</button>
              </div>

              <div className="summary-total">
                <span>Total a Pagar</span>
                <h2>$299.00</h2>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
