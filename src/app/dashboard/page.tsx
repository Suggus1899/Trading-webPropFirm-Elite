import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-textMain">Mis Cuentas</h1>
        <div className="bg-bgGlass border border-borderGlass px-4 py-2 rounded-full text-sm font-semibold text-textMain">
          Trader Activo
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account 1 */}
        <div className="bg-bgGlass border border-borderGlass rounded-xl p-6 flex flex-col gap-6 relative overflow-hidden group hover:border-primary/50 transition-colors">
          <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
          
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-textMain">Cuenta #PE-10492</h3>
            <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1 rounded text-xs font-bold tracking-wider">
              PASSED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-textMuted uppercase tracking-wider mb-1">Balance</p>
              <h4 className="text-2xl font-bold text-textMain">$54,200.00</h4>
            </div>
            <div>
              <p className="text-sm text-textMuted uppercase tracking-wider mb-1">Equity</p>
              <h4 className="text-2xl font-bold text-textMain">$54,350.00</h4>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-textMuted">
            <input type="checkbox" className="rounded border-borderGlass bg-bgGlass text-primary focus:ring-primary" />
            <label>Activar Copytrading Maestro</label>
          </div>

          <Link href="/dashboard/account/PE-10492" className="mt-auto block w-full text-center py-3 px-4 bg-transparent border border-primary text-primary hover:bg-primary hover:text-black rounded-lg font-bold transition-all">
            Ver Métricas en Vivo
          </Link>
        </div>

        {/* Account 2 */}
        <div className="bg-bgGlass border border-borderGlass rounded-xl p-6 flex flex-col gap-6 relative overflow-hidden group hover:border-primary/50 transition-colors">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
          
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-textMain">Cuenta #PE-10555</h3>
            <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded text-xs font-bold tracking-wider">
              ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-textMuted uppercase tracking-wider mb-1">Balance</p>
              <h4 className="text-2xl font-bold text-textMain">$25,100.00</h4>
            </div>
            <div>
              <p className="text-sm text-textMuted uppercase tracking-wider mb-1">Equity</p>
              <h4 className="text-2xl font-bold text-textMain">$24,900.00</h4>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-textMuted">
            <input type="checkbox" className="rounded border-borderGlass bg-bgGlass text-primary focus:ring-primary" />
            <label>Esclava (Copiando a #PE-10492)</label>
          </div>

          <Link href="/dashboard/account/PE-10555" className="mt-auto block w-full text-center py-3 px-4 bg-transparent border border-primary text-primary hover:bg-primary hover:text-black rounded-lg font-bold transition-all">
            Ver Métricas en Vivo
          </Link>
        </div>
      </section>

      <section className="bg-bgGlass border border-borderGlass rounded-xl p-6">
        <h2 className="text-2xl font-bold text-textMain mb-6">Calendario de Trading</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg p-4 text-center font-bold">+$450</div>
          <div className="bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg p-4 text-center font-bold">+$200</div>
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg p-4 text-center font-bold">-$150</div>
          <div className="bg-gray-500/10 border border-gray-500/20 text-textMuted rounded-lg p-4 text-center font-bold">0</div>
          <div className="bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg p-4 text-center font-bold">+$800</div>
        </div>
      </section>
    </div>
  );
}
