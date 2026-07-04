import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  return (
    <main className="landing-page">
      {/* Barra de Navegación Principal */}
      <nav className="navbar">
        <div className="logo">
          <h1>PropFirm Elite</h1>
        </div>
        <div className="nav-links">
          <Link href="#plans">Planes</Link>
          <Link href="#tournaments">Torneos</Link>
          <Link href="#faq">Reglas y FAQ</Link>
          <ThemeToggle />
          <Link href="/dashboard" className="btn-primary">Dashboard / Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content glass-panel">
          <h2 className="text-gradient">Fondeo Real para Traders Disciplinados</h2>
          <p>Consigue una cuenta de hasta $150,000 con las mejores condiciones del mercado. Pago rápido y retiros sin complicaciones.</p>
          <Link href="#plans" className="btn-large">Ver Planes de Fondeo</Link>
        </div>
      </header>

      {/* Matriz Interactiva de Planes */}
      <section id="plans" className="section plans-section">
        <div className="section-header">
          <h2>Elige tu Camino al Fondeo</h2>
          <p>Planes diseñados para traders serios.</p>
        </div>
        
        <div className="plans-grid">
          {/* Plan 25k */}
          <div className="plan-card glass-panel">
            <div className="plan-header">
              <h3>$25,000</h3>
              <p>Account Size</p>
            </div>
            <div className="plan-features">
              <div className="feature"><span>Profit Target (8%)</span> <span>$2,000</span></div>
              <div className="feature"><span>Daily Loss Limit (4%)</span> <span>$1,000</span></div>
              <div className="feature"><span>Max Trailing Drawdown (6%)</span> <span>$1,500</span></div>
              <div className="feature"><span>Max Contracts</span> <span>3 Minis</span></div>
            </div>
            <div className="plan-action">
              <p className="price">$149</p>
              <Link href="/checkout?plan=25k" className="btn-buy">Comprar Reto</Link>
            </div>
          </div>

          {/* Plan 50k */}
          <div className="plan-card popular glass-panel">
            <div className="badge">Más Popular</div>
            <div className="plan-header">
              <h3>$50,000</h3>
              <p>Account Size</p>
            </div>
            <div className="plan-features">
              <div className="feature"><span>Profit Target (8%)</span> <span>$4,000</span></div>
              <div className="feature"><span>Daily Loss Limit (4%)</span> <span>$2,000</span></div>
              <div className="feature"><span>Max Trailing Drawdown (6%)</span> <span>$3,000</span></div>
              <div className="feature"><span>Max Contracts</span> <span>5 Minis</span></div>
            </div>
            <div className="plan-action">
              <p className="price">$299</p>
              <Link href="/checkout?plan=50k" className="btn-buy">Comprar Reto</Link>
            </div>
          </div>

          {/* Plan 100k */}
          <div className="plan-card glass-panel">
            <div className="plan-header">
              <h3>$100,000</h3>
              <p>Account Size</p>
            </div>
            <div className="plan-features">
              <div className="feature"><span>Profit Target (8%)</span> <span>$8,000</span></div>
              <div className="feature"><span>Daily Loss Limit (4%)</span> <span>$4,000</span></div>
              <div className="feature"><span>Max Trailing Drawdown (6%)</span> <span>$6,000</span></div>
              <div className="feature"><span>Max Contracts</span> <span>10 Minis</span></div>
            </div>
            <div className="plan-action">
              <p className="price">$499</p>
              <Link href="/checkout?plan=100k" className="btn-buy">Comprar Reto</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Torneos */}
      <section id="tournaments" className="section tournaments-section">
        <div className="section-header">
          <h2>Torneos de Trading en Vivo</h2>
          <p>Compite con traders de todo el mundo y gana premios en efectivo y cuentas fondeadas.</p>
        </div>
        <div className="tournament-list">
          <div className="tournament-card glass-panel">
            <div className="tourney-info">
              <h3>Copa Elite Verano 2026</h3>
              <p>Inscripciones cierran en: <span className="countdown">03:12:45:10</span></p>
            </div>
            <div className="tourney-prize">
              <p>Bolsa de Premios</p>
              <h4>$50,000</h4>
            </div>
            <Link href="/tournaments/elite-verano-2026" className="btn-secondary">Ver Ranking / Participar</Link>
          </div>
        </div>
      </section>

      {/* FAQ y Reglas */}
      <section id="faq" className="section faq-section">
        <div className="section-header">
          <h2>Reglas Claras y Simples</h2>
        </div>
        <div className="faq-container">
          <details className="faq-item">
            <summary>Regla de Consistencia (30%)</summary>
            <p>Para asegurar que eres un trader consistente, ningún día de operativa puede representar más del 30% de tus ganancias totales. Si un día superas este límite, debes seguir operando de forma rentable hasta que ese día represente menos del 30%.</p>
          </details>
          <details className="faq-item">
            <summary>Noticias Macroeconómicas</summary>
            <p>Está prohibido abrir o cerrar operaciones 2 minutos antes y 2 minutos después de noticias de alto impacto (Cajas Rojas en Forex Factory). Las operaciones abiertas durante este periodo serán penalizadas.</p>
          </details>
          <details className="faq-item">
            <summary>Política de Retiros (Payouts)</summary>
            <p>Puedes solicitar tu primer retiro 14 días después de recibir tu cuenta financiada. Los retiros subsiguientes pueden solicitarse de forma semanal. Mantenemos un buffer del drawdown máximo aplicable.</p>
          </details>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-column brand-column">
            <h2>PropFirm Elite</h2>
            <p className="brand-description">Tu éxito es nuestro éxito. Únete a la firma de fondeo más transparente del mercado y opera con nuestro capital.</p>
            <div className="footer-socials">
              <a href="#" className="social-link" title="Discord">Discord</a>
              <a href="#" className="social-link" title="Twitter">X (Twitter)</a>
              <a href="#" className="social-link" title="Instagram">Instagram</a>
              <a href="#" className="social-link" title="YouTube">YouTube</a>
            </div>
          </div>
          
          <div className="footer-column links-column">
            <h3>Enlaces Legales</h3>
            <ul>
              <li><Link href="/legal/terms">Términos y Condiciones</Link></li>
              <li><Link href="/legal/privacy">Política de Privacidad</Link></li>
              <li><Link href="/legal/refunds">Política de Reembolsos</Link></li>
              <li><Link href="/legal/kyc">Políticas de KYC/AML</Link></li>
            </ul>
          </div>

          <div className="footer-column links-column">
            <h3>Comunidad y Soporte</h3>
            <ul>
              <li><Link href="/faq">Centro de Ayuda / FAQs</Link></li>
              <li><Link href="/rules">Reglas de Evaluación</Link></li>
              <li><Link href="/affiliates">Programa de Afiliados</Link></li>
              <li><a href="mailto:support@propfirmelite.com">support@propfirmelite.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-middle">
          <div className="risk-disclaimer">
            <strong>Aviso de Riesgo (Risk Disclaimer):</strong>
            <p>
              El trading de futuros, divisas y opciones contiene un alto nivel de riesgo y puede no ser adecuado para todos los inversores. 
              PropFirm Elite provee cuentas de entorno simulado con fines educativos y de evaluación. No somos un broker-dealer registrado.
              Todo el contenido y las cuentas otorgadas son exclusivamente en entornos de demostración B-Book hasta que el usuario es transferido al entorno A-Book a discreción de la empresa.
              El rendimiento pasado no es indicativo de resultados futuros.
            </p>
          </div>
          
          <div className="footer-column trust-badges">
            <div className="badges-list">
              <span className="footer-badge">SSL Secured</span>
              <span className="footer-badge">Pago Seguro</span>
              <span className="footer-badge">USDT (TRC20/ERC20)</span>
              <span className="footer-badge">BTC</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 PropFirm Elite. Todos los derechos reservados. | 1209 Orange Street, Wilmington, Delaware, US.</p>
        </div>
      </footer>
    </main>
  );
}
