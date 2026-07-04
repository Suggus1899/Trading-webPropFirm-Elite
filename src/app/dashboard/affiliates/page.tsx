export default function Affiliates() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-textMain">Programa de Afiliados</h1>
      </header>

      <section className="bg-bgGlass border border-borderGlass rounded-xl p-6 sm:p-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-primary mb-2">Postula a nuestro programa</h2>
          <p className="text-textMuted mb-8">Monetiza tu comunidad recomendando la mejor plataforma de fondeo.</p>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-textMain">¿Por qué quieres ser afiliado?</label>
              <textarea 
                className="w-full h-32 bg-transparent border border-borderGlass rounded-lg px-4 py-3 text-textMain focus:border-primary focus:outline-none transition-colors"
                placeholder="Cuéntanos sobre tu experiencia y por qué somos buena opción para ti..."
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-textMain">Redes Sociales / YouTube / Canal de Telegram (URLs)</label>
              <textarea 
                className="w-full h-24 bg-transparent border border-borderGlass rounded-lg px-4 py-3 text-textMain focus:border-primary focus:outline-none transition-colors"
                placeholder="https://youtube.com/... https://t.me/..."
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-textMain">Tamaño estimado de tu comunidad</label>
              <select className="w-full bg-transparent border border-borderGlass rounded-lg px-4 py-3 text-textMain focus:border-primary focus:outline-none transition-colors">
                <option value="" className="bg-bgMain">Selecciona una opción</option>
                <option value="1" className="bg-bgMain">1 - 1,000</option>
                <option value="2" className="bg-bgMain">1,001 - 10,000</option>
                <option value="3" className="bg-bgMain">10,001 - 50,000</option>
                <option value="4" className="bg-bgMain">Más de 50,000</option>
              </select>
            </div>

            <button type="submit" className="bg-primary text-black font-bold px-8 py-3 rounded-lg hover:bg-primaryHover transition-colors">
              Enviar Postulación
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
