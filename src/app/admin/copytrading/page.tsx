import Link from 'next/link';
import '../payouts/admin.css';
import './copytrading.css';

export default function CopytradingAdmin() {
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="logo">
          <h2>Admin Panel</h2>
        </div>
        <nav className="sidebar-nav">
          <Link href="/admin/plans">Gestión de Planes</Link>
          <Link href="/admin/affiliates">Aprobación Afiliados</Link>
          <Link href="/admin/payouts">Consola de Payouts</Link>
          <Link href="/admin/copytrading" className="active">Copytrading A-Book</Link>
        </nav>
      </aside>
      
      <main className="admin-content">
        <header className="admin-header">
          <h1>Copytrading Institucional (A-Book)</h1>
          <div className="master-toggle">
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider round"></span>
            </label>
            <span>Motor Maestro Activo</span>
          </div>
        </header>

        <section className="copytrading-panel">
          <div className="table-responsive">
            <table className="admin-table copy-table">
              <thead>
                <tr>
                  <th>Trader / Cuenta</th>
                  <th>Winrate (%)</th>
                  <th>Profit Factor</th>
                  <th>Ratio de Ganancia</th>
                  <th>Días Rentables</th>
                  <th>Multiplicador</th>
                  <th>Copiar (A-Book)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="active-copy">
                  <td>
                    <strong>Juan Pérez</strong>
                    <br/><span className="text-muted">PE-10492 (Real)</span>
                  </td>
                  <td>68%</td>
                  <td>2.4</td>
                  <td>1.5</td>
                  <td>22</td>
                  <td>
                    <div className="multiplier-input">
                      <span>x</span>
                      <input type="number" min="5" defaultValue="10" />
                    </div>
                  </td>
                  <td>
                    <label className="switch small">
                      <input type="checkbox" defaultChecked />
                      <span className="slider round"></span>
                    </label>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>María Gómez</strong>
                    <br/><span className="text-muted">PE-08211 (Real)</span>
                  </td>
                  <td>55%</td>
                  <td>1.8</td>
                  <td>1.2</td>
                  <td>14</td>
                  <td>
                    <div className="multiplier-input">
                      <span>x</span>
                      <input type="number" min="5" defaultValue="5" />
                    </div>
                  </td>
                  <td>
                    <label className="switch small">
                      <input type="checkbox" />
                      <span className="slider round"></span>
                    </label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
