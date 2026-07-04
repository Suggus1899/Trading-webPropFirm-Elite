export default function Profile() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-textMain">Mi Perfil</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-bgGlass border border-borderGlass rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-textMain mb-6">Información Personal</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textMuted">Nombre(s)</label>
                  <input type="text" className="w-full bg-transparent border border-borderGlass rounded-lg px-4 py-2 text-textMain focus:border-primary focus:outline-none transition-colors" defaultValue="Juan" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textMuted">Apellidos</label>
                  <input type="text" className="w-full bg-transparent border border-borderGlass rounded-lg px-4 py-2 text-textMain focus:border-primary focus:outline-none transition-colors" defaultValue="Pérez" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-textMuted">Correo Electrónico</label>
                  <input type="email" className="w-full bg-transparent border border-borderGlass rounded-lg px-4 py-2 text-textMain focus:border-primary focus:outline-none transition-colors" defaultValue="juan@example.com" readOnly />
                </div>
              </div>
              <button type="button" className="bg-primary text-black font-bold px-6 py-2 rounded-lg hover:bg-primaryHover transition-colors">Guardar Cambios</button>
            </form>
          </section>

          <section className="bg-bgGlass border border-borderGlass rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-textMain mb-6">Seguridad</h2>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-textMuted">Contraseña Actual</label>
                <input type="password" className="w-full bg-transparent border border-borderGlass rounded-lg px-4 py-2 text-textMain focus:border-primary focus:outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-textMuted">Nueva Contraseña</label>
                <input type="password" className="w-full bg-transparent border border-borderGlass rounded-lg px-4 py-2 text-textMain focus:border-primary focus:outline-none transition-colors" />
              </div>
              <button type="button" className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-black font-bold px-6 py-2 rounded-lg transition-colors">Actualizar Contraseña</button>
            </form>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-bgGlass border border-borderGlass rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-textMain mb-4">Verificación KYC</h2>
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg p-4 mb-6">
              <p className="font-bold flex items-center gap-2">
                <span>⚠️</span> No Verificado
              </p>
              <p className="text-sm mt-1">Debes verificar tu identidad antes de solicitar tu primer retiro.</p>
            </div>
            <button className="w-full py-3 bg-primary text-black font-bold rounded-lg hover:bg-primaryHover transition-colors">
              Iniciar Verificación
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
