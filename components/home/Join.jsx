const Join = () => {
  return (
    <section className="relative py-20 md:py-24 font-sans overflow-hidden">
      {/* Rich gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-400" />

      {/* Decorative floating orbs */}
      <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center space-y-8">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full text-white/90 text-sm font-semibold">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            Únete a nuestra misión
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
              Sé Parte de Nuestro{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-cyan-200">
                Futuro
              </span>
            </h2>
            <p className="text-sky-50/90 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Únete a nosotros para escribir el próximo capítulo de impacto social
              y empoderamiento juvenil en El Salvador.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button className="cursor-pointer w-full sm:w-auto px-10 py-4 bg-white text-sky-600 font-bold rounded-xl text-lg shadow-xl shadow-sky-900/20 hover:bg-sky-50 transform hover:scale-105 active:scale-95 transition-all duration-300">
              Ser Voluntario Ahora
            </button>
            <button className="cursor-pointer w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-white/40 text-white font-bold rounded-xl text-lg hover:bg-white/15 hover:border-white/70 transform hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm">
              Asóciate con Nosotros
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Join;