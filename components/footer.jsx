import Image from 'next/image';

export default function Footer() {
  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/volunteers', label: 'Voluntarios' },
    { href: '/campus', label: 'Campus JA' },
    { href: '/donations', label: 'Donaciones' },
  ];

  return (
    <footer className="w-full bg-slate-900 text-slate-300">
      {/* Top section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo + description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="text-sky-500 w-7 h-7">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"/>
                </svg>
              </div>
              <span className="font-bold text-white text-lg">Junior Achievement</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Empoderando a la juventud salvadoreña desde 1975 a través de programas de educación financiera, emprendimiento y preparación laboral.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {/* Facebook */}
              <a className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all duration-200 cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-2.9h2V9.8c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2v1.5h2.3l-.4 2.9h-1.9v7A10 10 0 0022 12z" />
                </svg>
              </a>
              {/* Instagram */}
              <a className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all duration-200 cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.8-.9a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0z" />
                </svg>
              </a>
              {/* Share/Twitter */}
              <a className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all duration-200 cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm9 4.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm0-9a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zM9.3 10.8l5.4-3.1m-5.4 5.5l5.4 3.1"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 mb-5 uppercase tracking-widest">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-2 transition-all duration-200 group"
                  >
                    <span className="w-0 h-0.5 bg-sky-500 group-hover:w-3 rounded-full transition-all duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 mb-5 uppercase tracking-widest">
              Contacto
            </h4>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <svg className="w-4 h-4 text-sky-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15A2.25 2.25 0 012.25 17.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75m19.5 0v.243a2.25 2.25 0 01-.952 1.847l-7.5 5.455a2.25 2.25 0 01-2.596 0l-7.5-5.455A2.25 2.25 0 012.25 6.993V6.75"/>
              </svg>
              <span className="hover:text-white transition-colors cursor-pointer">
                contact@juniorachievementelsalvador.org
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 Junior Achievement El Salvador. Todos los derechos reservados.</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            Empoderando juventud desde 1975
          </span>
        </div>
      </div>
    </footer>
  );
}
