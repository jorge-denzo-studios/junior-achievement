export default function MisionVisionSection() {
  return (
    <section className="py-20 md:py-24 font-sans bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section heading */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-sky-500 font-bold tracking-widest text-sm uppercase">
            <span className="w-6 h-0.5 bg-sky-500 rounded-full" />
            Quiénes Somos
            <span className="w-6 h-0.5 bg-sky-500 rounded-full" />
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 leading-tight">
            Nuestra Esencia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Misión card – gradient border */}
          <div className="gradient-border p-10 hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-100 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-500 mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
                <path d="M12.17 9.53c2.307-2.592 3.278-4.684 3.641-6.218.21-.887.214-1.58.16-2.065a3.6 3.6 0 0 0-.108-.563 2 2 0 0 0-.078-.23V.453c-.073-.164-.168-.234-.352-.295a2 2 0 0 0-.16-.045 4 4 0 0 0-.57-.093c-.49-.044-1.19-.03-2.08.188-1.536.374-3.618 1.343-6.161 3.604l-2.4.238h-.006a2.55 2.55 0 0 0-1.524.734L.15 7.17a.512.512 0 0 0 .433.868l1.896-.271c.28-.04.592.013.955.132.232.076.437.16.655.248l.203.083c.196.816.66 1.58 1.275 2.195.613.614 1.376 1.08 2.191 1.277l.082.202c.089.218.173.424.249.657.118.363.172.676.132.956l-.271 1.9a.512.512 0 0 0 .867.433l2.382-2.386c.41-.41.668-.949.732-1.526zm.11-3.699c-.797.8-1.93.961-2.528.362-.598-.6-.436-1.733.361-2.532.798-.799 1.93-.96 2.528-.361s.437 1.732-.36 2.531Z"/>
                <path d="M5.205 10.787a7.6 7.6 0 0 0 1.804 1.352c-1.118 1.007-4.929 2.028-5.054 1.903-.126-.127.737-4.189 1.839-5.18.346.69.837 1.35 1.411 1.925"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Nuestra Misión</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              Inspirar y preparar a los jóvenes para tener éxito en una economía global a través 
              de programas de aprendizaje experiencial enfocados en salud financiera, preparación 
              laboral y emprendimiento.
            </p>
          </div>

          {/* Visión card – rich gradient fill */}
          <div className="relative overflow-hidden rounded-2xl p-10 bg-gradient-to-br from-sky-500 via-sky-600 to-cyan-500 text-white hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-300/40 transition-all duration-300 group">
            {/* Decorative circles */}
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-white/10 rounded-full" />
            <div className="absolute -bottom-12 -left-6 w-40 h-40 bg-white/5 rounded-full" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white mb-6 group-hover:bg-white/30 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 16 16">
                  <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/>
                  <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Nuestra Visión</h3>
              <p className="leading-relaxed text-lg text-white/90">
                Un mundo donde cada joven tenga las habilidades y la mentalidad para construir 
                comunidades prósperas e impulsar la prosperidad económica para sí mismos y su país.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
