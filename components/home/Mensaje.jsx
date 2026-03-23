import Image from "next/image";

const Mensaje = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-white to-slate-50 font-sans">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative bg-white rounded-[2rem] p-8 md:p-14 shadow-xl shadow-slate-200/60 flex flex-col md:flex-row items-center gap-12 overflow-hidden border border-slate-100/80">

          {/* Decorative gradient blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

          {/* Photo */}
          <div className="relative w-full md:w-1/3 shrink-0 z-10">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <Image
                src="/images/home/profile_photo.png"
                alt="Ricardo Monterrosa"
                width={400}
                height={500}
                className="w-full h-auto object-cover"
              />
              {/* Photo overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 to-transparent" />
            </div>
            {/* Floating background accent */}
            <div className="absolute -bottom-3 -right-3 w-full h-full bg-gradient-to-br from-sky-100 to-cyan-100 rounded-2xl -z-10 rotate-3" />
          </div>

          {/* Text */}
          <div className="w-full md:w-2/3 space-y-6 relative z-10">
            {/* Large opening quotes */}
            <div className="absolute -top-6 -left-2 text-sky-100 select-none">
              <svg width="72" height="72" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.748-9.762 9-10.361l.596 1.429c-2.981.85-4.596 2.611-4.881 5.281 1.344.181 2.373 1.229 2.373 2.622 0 1.484-1.206 2.69-2.69 2.69-.73 0-1.393-.292-1.875-.766l-.132.132zm-12 0v-7.391c0-5.704 3.748-9.762 9-10.361l.596 1.429c-2.981.85-4.596 2.611-4.881 5.281 1.344.181 2.373 1.229 2.373 2.622 0 1.484-1.206 2.69-2.69 2.69-.73 0-1.393-.292-1.875-.766l-.132.132z" />
              </svg>
            </div>

            <div className="relative">
              <span className="inline-flex items-center gap-2 text-sky-500 font-bold tracking-widest text-sm uppercase mb-4">
                <span className="w-6 h-0.5 bg-sky-500 rounded-full" />
                Mensaje del Presidente
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight">
                Un Mensaje sobre Nuestro{' '}
                <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-500">
                  Legado
                </span>
              </h2>

              <div className="space-y-4 text-slate-600">
                <p className="text-lg leading-relaxed">
                  "Nuestra visión para la juventud de El Salvador va más allá de enseñar habilidades empresariales. Estamos construyendo una generación de líderes resilientes que creen en su propio potencial para transformar la realidad."
                </p>
                <p className="text-lg leading-relaxed">
                  "Al mirar atrás en nuestra historia, vemos más que solo números: vemos miles de sueños que se convirtieron en negocios sostenibles y miles de jóvenes que ahora lideran con integridad y propósito."
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4">
                <div>
                  <p className="font-black text-xl text-slate-900">Ricardo Monterrosa</p>
                  <p className="text-sky-500 font-semibold text-sm uppercase tracking-wide mt-0.5">
                    Presidente, Junior Achievement El Salvador
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mensaje;