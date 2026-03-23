'use client'
import { useTranslations } from 'next-intl';

export default function Legado() {
  const t = useTranslations('Legacy');

  return (
    <section className="py-20 md:py-24 font-sans bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Text content */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-sky-500 font-bold tracking-widest text-sm uppercase">
                <span className="w-6 h-0.5 bg-sky-500 rounded-full" />
                {t('sectionTopic')}
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 leading-tight">
                {t('legacyTitle')}
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>{t('legacyContent')}</p>
            </div>

            {/* Modern pill tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 border border-sky-100 rounded-full text-sky-600 text-sm font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0M5.078 8.408V9.16h.822c.088 0 .26.01.458.04l-1.281 3.8H6.1l.301-.906h1.585l.301.906h1.035L8.036 8.448c.066-.011.14-.02.211-.02h.822V7.67H7.71V7.29c0-.286.063-.505.188-.659.126-.154.315-.23.567-.23.235 0 .44.06.61.18l.318-.706a1.688 1.688 0 0 0-.935-.26c-.438 0-.788.138-1.046.413-.258.276-.388.655-.388 1.135v.307H5.078z"/>
              </svg>
              Desde 1975 · El Salvador
            </div>
          </div>

          {/* Stats column */}
          <div className="lg:col-span-5 flex flex-row items-start gap-6">
            {/* Stat 1 */}
            <div className="group flex-1 bg-gradient-to-br from-sky-50 to-sky-100/50 border border-sky-100 rounded-2xl p-6 text-center hover:-translate-y-1 transition-all duration-300">
              <span className="block text-5xl md:text-6xl font-black text-sky-500 leading-none">100+</span>
              <span className="block text-slate-500 font-semibold text-xs mt-3 uppercase tracking-widest">
                Años de historia
              </span>
            </div>

            {/* Stat 2 */}
            <div className="group flex-1 bg-gradient-to-br from-sky-500 to-cyan-400 rounded-2xl p-6 text-center hover:-translate-y-1 transition-all duration-300">
              <span className="block text-5xl md:text-6xl font-black text-white leading-none">100+</span>
              <span className="block text-sky-100 font-semibold text-xs mt-3 uppercase tracking-widest">
                Países atendidos
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
