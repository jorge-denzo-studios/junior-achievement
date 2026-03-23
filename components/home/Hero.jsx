'use client';
import { Lexend } from 'next/font/google';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const lexend = Lexend({ 
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-lexend', 
});

export default function Hero() {
  const t = useTranslations('Hero');

  return (
    <div className={`${lexend.variable} relative w-full h-[680px] flex items-center justify-center overflow-hidden`}>
      {/* Background Images */}
      <Image
        src="/images/home/hero.png"
        alt="Hero Desktop"
        fill
        className="absolute object-cover object-center hidden sm:block"
        priority
      />
      <Image
        src="/images/home/hero-mobile.png"
        alt="Hero Mobile"
        fill
        className="absolute object-cover object-center block sm:hidden"
        priority
      />

      {/* Gradient overlay – richer, modern look */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/35 to-sky-900/20 z-10" />

      {/* Floating accent orb */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl z-10 animate-float" />

      {/* Content */}
      <div className="relative z-20 text-white text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="animate-fade-in inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-sky-200">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          Junior Achievement El Salvador
        </div>

        <h1 className="animate-fade-in-up animate-delay-100 text-4xl sm:text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter font-[family-name:var(--font-lexend)] mb-6">
          {t.rich('heroTitle', {
            highlight: (chunks) => (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-400">
                {chunks}
              </span>
            )
          })}
        </h1>

        <p className="animate-fade-in-up animate-delay-200 text-lg sm:text-xl md:text-2xl mb-10 text-white/80 max-w-2xl mx-auto">
          {t('heroParagraph')}
        </p>

        <div className="animate-fade-in-up animate-delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="cursor-pointer bg-sky-500 hover:bg-sky-400 text-white font-bold py-4 px-10 rounded-xl text-lg transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-sky-500/40 hover:shadow-sky-400/50">
            {t('buttonText')}
          </button>
          <button className="cursor-pointer bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-10 rounded-xl text-lg transform hover:scale-105 active:scale-95 transition-all duration-300">
            Conoce Más
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/30 to-transparent z-20" />
    </div>
  );
}