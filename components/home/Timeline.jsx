export default function Timeline() {

  const steps = [
    {
      year: "75",
      label: "1975",
      title: "El Comienzo",
      description: "Junior Achievement llega a El Salvador, introduciendo el 'Programa de Empresa' al primer grupo de estudiantes de secundaria en San Salvador.",
      position: "right",
    },
    {
      year: "05",
      label: "2005",
      title: "Expansión Digital",
      description: "Lanzamiento de los primeros programas de alfabetización digital, cerrando la brecha tecnológica para comunidades rurales en todo el país.",
      position: "left",
    },
    {
      year: "20",
      label: "2020",
      title: "Centro de Innovación",
      description: "Se establece el Centro de Innovación Empresarial, alcanzando un hito de 500,000 exalumnos transformados a través de programas JA.",
      position: "right",
    },
  ];

  function TimelineCard({ step }) {
    return (
      <div className="w-[360px] bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-2 hover:shadow-xl hover:shadow-sky-100/50 hover:border-sky-100 transition-all duration-300 cursor-default group">
        <span className="inline-block text-xs font-bold text-sky-500 bg-sky-50 px-3 py-1 rounded-full mb-3">{step.label}</span>
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors duration-200">
          {step.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    );
  }

  return (
    <section className="w-full bg-gradient-to-b from-[#f5f7f8] to-[#eef2f5]">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 font-sans">

        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-sky-500 font-bold tracking-widest text-sm uppercase">
            <span className="w-6 h-0.5 bg-sky-500 rounded-full" />
            Nuestra historia
            <span className="w-6 h-0.5 bg-sky-500 rounded-full" />
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 leading-tight">
            Evolución en El Salvador
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            Rastreando nuestro impacto desde el primer capítulo local hasta convertirnos en un pilar del desarrollo nacional.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-sky-200 via-sky-400 to-sky-200 -translate-x-1/2" />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative grid grid-cols-1 md:grid-cols-[1fr_200px_1fr] items-center"
              >
                {/* Left card (desktop) */}
                <div className="hidden md:flex justify-end pr-0">
                  {step.position === 'left' && <TimelineCard step={step} />}
                </div>

                {/* Center dot with pulse ring */}
                <div className="relative flex justify-center">
                  <div className={`
                    relative pulse-ring z-20 hidden md:flex items-center justify-center
                    w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-white
                    font-bold text-base shadow-lg shadow-sky-300/50
                  `}>
                    {step.year}
                  </div>
                </div>

                {/* Right card (desktop + mobile) */}
                <div className="relative flex justify-center md:justify-start pl-0">

                  {/* Mobile Card */}
                  <div className="md:hidden relative w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
                    <div className={`
                      absolute top-1/2 -translate-y-1/2
                      w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-white
                      font-bold text-sm flex items-center justify-center
                      shadow-lg shadow-sky-200
                      ${step.position === 'left' ? '-left-5' : '-right-5'}
                    `}>
                      {step.year}
                    </div>
                    <span className="inline-block text-xs font-bold text-sky-500 bg-sky-50 px-3 py-1 rounded-full mb-2">{step.label}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">{step.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                  </div>

                  {/* Desktop Right Card */}
                  {step.position === 'right' && (
                    <div className="hidden md:block">
                      <TimelineCard step={step} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}