import Image from "next/image";

export default function HeroSection() {
  return (
    <main className="bg-[#f5f7f8]">
      {/* Sección inicial */}
      <section className="w-full py-16">
        <div className="mx-auto md:w-[85%] w-[90%] max-w-[1400px] flex flex-col lg:flex-row items-center gap-16">
            
          <div className="w-full lg:w-[48%]">
            <span className="inline-block text-xs text-sky-500 mb-4 bg-[#ddeff8] py-1 px-2 rounded-2xl tracking-widest font-[600]">
              CENTRO DE INNOVACIÓN
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-black mb-4">
              Donde el futuro 
              de la juventud 
              salvadoreña
              toma forma
            </h1>

            <p className="text-black text-xs md:text-lg max-w-md mb-8 font-[490]">
              Campus JA es el corazón de la innovación y el emprendimiento,
              diseñado para empoderar a la próxima generación de líderes a través
              del aprendizaje práctico y el impacto social.
            </p>

            <div className="flex gap-4">
              <button className="bg-sky-500 text-white md:px-6 md:py-3 px-4 py-1 rounded-lg font-semibold hover:bg-sky-600 transition">
                Agenda una Visita
              </button>

              <button className="bg-white text-black md:px-6 md:py-3 px-4 py-1 rounded-lg font-semibold border border-slate-200 hover:bg-slate-100 transition">
                Conviértete en Socio
              </button>
            </div>
          </div>

          {/* Imagen */}
          <div className="w-full lg:w-[52%] relative h-[190px] lg:h-[300px] rounded-2xl overflow-hidden shadow-2xl shadow-blue-700/50">
            <Image
              src="/campus/img1.png"
              alt="Espacio de trabajo moderno"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

      </section>
      
      {/*Recuadros con Datos*/}
      <section className="w-full py-1 md:py15">
        <div className="mx-auto w-[85%] max-w-[1400px]">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Recuadro 1 */}
            <div className="relative bg-white rounded-2xl p-8 shadow-sm">
              <div className="absolute top-6 right-6 w-10 h-10">
                <Image
                  src="/campus/1.png"
                  alt="Icono innovación"
                  fill
                  className="object-contain"
                />
              </div>

              <p className="text-sm text-slate-500 font-[600] mb-2">
                ESTUDIANTES ATENDIDOS
              </p>

              <h3 className="text-3xl font-[700] text-black">
                15,000+
              </h3>
            </div>

            {/* Recuadro 2 */}
            <div className="relative bg-white rounded-2xl p-8 shadow-sm">
              <div className="absolute top-6 right-6 w-10 h-10">
                <Image
                  src="/campus/2.png"
                  alt="Icono liderazgo"
                  fill
                  className="object-contain"
                />
              </div>

              <p className="text-sm text-slate-500 font-[600] mb-2">
                STARDUPS LANZADAS
              </p>

              <h3 className="text-3xl font-[700] text-black">
                120
              </h3>
            </div>

            {/* Recuadro 3 */}
            <div className="relative bg-white rounded-2xl p-8 shadow-sm">
              <div className="absolute top-6 right-6 w-10 h-10">
                <Image
                  src="/campus/3.png"
                  alt="Icono comunidad"
                  fill
                  className="object-contain"
                />
              </div>

              <p className="text-sm text-slate-500 font-[600] mb-2">
                TALLERES REALIZADOS
              </p>

              <h3 className="text-3xl font-[700] text-black">
                450+
              </h3>
            </div>

          </div>
        </div>
      </section>

      {/* Áreas del campus */}
      <section className="w-full py-20">
        <div className="mx-auto w-[85%] max-w-[1400px]">
          
          {/* Título */}
          <h2 className="text-4xl font-extrabold text-black mb-6">
            Explora el Campus
          </h2>

          {/* Subtítulo */}
          <p className="text-[#607c8a] dark:text-gray-400 text-xl leading-normal max-w-3xl mb-10">
            Nuestra instalación física es más que un edificio. Es un ecosistema diseñado
            para la creación rápida de prototipos, el diseño creativo y la alfabetización
            financiera.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            
            {/* Laboratorio de Innovación */}
            <div>
              <div className="relative w-full h-[260px] rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/campus/lab.png"
                  alt="Laboratorio de Innovación"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Laboratorio de Innovación
              </h3>

              <p className="text-[#607c8a] leading-relaxed">
                Equipado con tecnología de vanguardia para la creación rápida de
                prototipos y diseño digital creativo.
              </p>
            </div>

            {/* Zona de Emprendimiento */}
            <div>
              <div className="relative w-full h-[260px] rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/campus/emp.png"
                  alt="Zona de Emprendimiento"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Zona de Emprendimiento
              </h3>

              <p className="text-[#607c8a] leading-relaxed">
                Un espacio de trabajo dedicado para que jóvenes fundadores colaboren,
                hagan lluvia de ideas y escalen sus emprendimientos sociales.
              </p>
            </div>

            {/* Aulas Digitales */}
            <div>
              <div className="relative w-full h-[260px] rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/campus/aulas.png"
                  alt="Aulas Digitales"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Aulas Digitales
              </h3>

              <p className="text-[#607c8a] leading-relaxed">
                Entornos de aprendizaje interactivos optimizados para cursos de
                programación, marketing y alfabetización financiera.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Nuestros Programas de Impacto */}
      <section className="w-full py-5">
        <div className="mx-auto w-[85%] max-w-[1400px]">
          
          {/* Contenedor principal */}
          <div className="rounded-3xl border border-slate-200 bg-white p-10 lg:p-14">
            <div className="flex flex-col lg:flex-row gap-14">
              
              {/* Izquierda – 35% */}
              <div className="w-full lg:w-[35%]">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-6">
                  Nuestros Programas de Impacto
                </h2>

                <p className="text-[#607c8a] text-lg leading-normal mb-8">
                  Nos enfocamos en tres pilares principales que definen el camino
                  de un joven líder exitoso en El Salvador.
                </p>

                <ul className="space-y-4">
                  {[
                    "Independencia Financiera",
                    "Competencia Tecnológica",
                    "Responsabilidad Cívica",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-sky-500 text-sky-500 text-sm font-bold">
                        ✓
                      </span>
                      <span className="text-slate-900 font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Derecha – 65% */}
              <div className="w-full lg:w-[65%] grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                {/* Card */}
                {[
                  {
                    title: "Finanzas Personales",
                    text: "Dominio de la gestión del dinero desde temprana edad a través de simulaciones y orientación experta.",
                    icon: "💰",
                  },
                  {
                    title: "Generación de Ideas",
                    text: "Talleres de Design Thinking donde los estudiantes resuelven problemas reales de la comunidad.",
                    icon: "💡",
                  },
                  {
                    title: "Bootcamps de Programación",
                    text: "Capacitación intensiva a corto plazo enfocada en desarrollo web y aplicaciones móviles.",
                    icon: "💻",
                  },
                  {
                    title: "Marketing Social",
                    text: "Narrativa digital y gestión de marca para emprendimientos sociales emergentes.",
                    icon: "📣",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="bg-[#f5f7f8] rounded-2xl border border-slate-200 p-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center mb-3 text-xl">
                      {card.icon}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {card.title}
                    </h3>

                    <p className="text-slate-600 leading-relaxed text-sm">
                      {card.text}
                    </p>
                  </div>
                ))}

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Conéctate Ahora */}
      <section className="w-full py-20">
        <div className="mx-auto w-[85%] max-w-[1400px]">
          
          {/* Contenedor principal */}
          <div className="relative overflow-hidden rounded-3xl flex flex-col lg:flex-row shadow-lg">
            
            {/* Lado izquierdo */}
            <div className="w-full lg:w-[50%] bg-sky-500 px-10 py-14 lg:px-14 lg:py-20 flex flex-col justify-center">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                Sé parte de la <br /> transformación
              </h2>

              <p className="text-white/90 text-lg leading-relaxed max-w-md mb-10">
                Únete a nosotros en la construcción del próximo capítulo de El
                Salvador. Ya seas un estudiante con un sueño o una organización
                con visión, tu lugar está aquí.
              </p>

              <button className="inline-flex items-center gap-2 bg-white text-sky-500 font-semibold px-6 py-3 rounded-lg w-fit hover:bg-slate-100 transition">
                Conéctate Ahora
                <span className="text-xl">→</span>
              </button>
            </div>

            {/* Lado derecho */}
            <div className="relative w-full lg:w-[50%] min-h-[320px] bg-gradient-to-br from-sky-600 via-teal-600 to-slate-900">
              
              {/* Card flotante */}
              <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 max-w-xs text-white">
                <p className="text-xs uppercase tracking-wide text-white/70 mb-2">
                  Próxima actividad
                </p>

                <h3 className="text-lg font-bold mb-1">
                  Cumbre de Innovación Social
                </h3>

                <p className="text-sm text-white/80">
                  24 de Octubre, 2024
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="w-[85%] mx-auto py-2 pb-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LADO IZQUIERDO */}
          <div className="w-full lg:w-full">
            {/* Título */}
            <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
              Visita Nuestra Sede
            </h2>

            {/* Descripción */}
            <p className="text-[#607c8a] text-md leading-normal mb-10">
              Ubicada en el corazón del distrito empresarial, Campus JA es accesible
              y está abierto para todas las mentes jóvenes aspirantes.
            </p>

            {/* Dirección */}
            <div className="flex items-start gap-4 mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-sky-100 text-sky-500">
                📍
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  San Salvador, El Salvador
                </p>
                <p className="text-slate-600">
                  Avenida Las Magnolias, Distrito El Espino
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-sky-100 text-sky-500">
                ✉️
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  Consulta General
                </p>
                <a
                  href="mailto:hola@jaelsalvador.org"
                  className="text-sky-500 hover:underline"
                >
                  hola@jaelsalvador.org
                </a>
              </div>
            </div>
          </div>

          {/* LADO DERECHO */}
          <div className="w-[100%] h-[400px] md:h-[380px] flex flex-col">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4077.338256074857!2d-89.24175166175357!3d13.711180573935478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f63301a2cb4ef59%3A0xee056fcc96d337af!2sJunior%20Achievement%20El%20Salvador%20El%20Salvador!5e0!3m2!1ses-419!2ssv!4v1770249880566!5m2!1ses-419!2ssv"
              className="w-full h-full rounded-2xl"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            >
            </iframe>
          </div>
        </div>
      </section>
    </main>
  );
}