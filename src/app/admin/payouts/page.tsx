"use client";

import { useState } from 'react';
import Link from 'next/link';
import './admin.css';

export default function PayoutsAdmin() {
  const [txHash, setTxHash] = useState('');

  const handleApprove = () => {
    if (!txHash) {
      alert("Por favor ingrese el Hash de la transacción (txHash) antes de aprobar.");
      return;
    }
    alert(`Retiro aprobado exitosamente con txHash: ${txHash}`);
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="logo">
          <h2>Admin Panel</h2>
        </div>
        <nav className="sidebar-nav">
          <Link href="/admin/plans">Gestión de Planes</Link>
          <Link href="/admin/affiliates">Aprobación Afiliados</Link>
          <Link href="/admin/payouts" className="active">Consola de Payouts</Link>
          <Link href="/admin/copytrading">Copytrading A-Book</Link>
        </nav>
      </aside>
      
      <main className="admin-content">
        <header className="admin-header">
          <h1>Auditoría de Payouts</h1>
          <div className="user-profile">
            <span>SuperAdmin</span>
          </div>
        </header>

        <section className="payout-requests">
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID Solicitud</th>
                  <th>Trader</th>
                  <th>Cuenta</th>
                  <th>Monto Solicitado</th>
                  <th>Método / Wallet</th>
                  <th>Score IA</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#PAY-9921</td>
                  <td>trader@ejemplo.com</td>
                  <td>PE-10492</td>
                  <td>$4,500.00</td>
                  <td>
                    <strong>USDT (TRC20)</strong><br/>
                    <small>TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t</small>
                  </td>
                  <td>
                    <span className="ai-score danger">42/100 (Riesgo Alto)</span>
                  </td>
                  <td><span className="status pending">Pendiente</span></td>
                  <td>
                    <button className="btn-secondary small">Ver Detalles</button>
                  </td>
                </tr>
                <tr>
                  <td>#PAY-9922</td>
                  <td>pro.trader@mail.com</td>
                  <td>PE-08211</td>
                  <td>$2,100.00</td>
                  <td>
                    <strong>BTC (Bitcoin)</strong><br/>
                    <small>1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</small>
                  </td>
                  <td>
                    <span className="ai-score safe">98/100 (Seguro)</span>
                  </td>
                  <td><span className="status pending">Pendiente</span></td>
                  <td>
                    <button className="btn-secondary small">Ver Detalles</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Widget de Auditoría IA Expandido (Simulación para la primera fila) */}
          <div className="ai-audit-widget">
            <div className="widget-header">
              <h3>Reporte de Inteligencia Artificial - Solicitud #PAY-9921</h3>
              <span className="ai-score danger">Score Global: 42/100</span>
            </div>
            <div className="widget-body">
              <div className="audit-item violation">
                <h4>Filtro HFT (High Frequency Trading)</h4>
                <p>Se detectaron 15 operaciones con duración menor a 1 segundo. Esto viola la regla de HFT permitida por la firma.</p>
              </div>
              <div className="audit-item violation">
                <h4>Cruce de Noticias Macroeconómicas</h4>
                <p>Operación de 5 contratos en NQ ejecutada el 15/07 a las 08:31 AM EST, exactamente 1 minuto después del reporte de CPI.</p>
              </div>
              <div className="audit-item safe">
                <h4>Análisis de Consistencia (30%)</h4>
                <p>Aprobado. El día más rentable representa el 22% del profit total.</p>
              </div>
              
              <div className="crypto-payout-section">
                <h4>Detalles de Envío (Criptomonedas)</h4>
                <p><strong>Red:</strong> USDT TRC20</p>
                <p><strong>Dirección:</strong> TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t</p>
                
                <div style={{ marginTop: '15px' }}>
                  <label htmlFor="txHash" style={{ display: 'block', marginBottom: '5px' }}>Hash de Transacción (txHash):</label>
                  <input 
                    type="text" 
                    id="txHash" 
                    placeholder="Ingrese el hash después de enviar los fondos" 
                    value={txHash}
                    onChange={(e) => setTxHash(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                </div>
              </div>
            </div>
            <div className="widget-actions">
              <button className="btn-danger">Denegar Payout y Bloquear</button>
              <button className="btn-primary" onClick={handleApprove}>Aprobar y Registrar Pago</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
