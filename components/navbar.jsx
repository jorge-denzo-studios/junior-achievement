'use client';
import { useTranslations, useLocale } from 'next-intl';
import { Link, useRouter, usePathname } from '../navigation';

export default function NavBar() {
  const t = useTranslations('NavBar');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'es' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  const links = [
    { href: '/', label: t('home') },
    { href: '/volunteers', label: t('volunteers') },
    { href: '/campus', label: 'Campus JA' },
    { href: '/donations', label: t('donations') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/80 px-4 md:px-10 py-3 shadow-sm shadow-slate-900/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between whitespace-nowrap">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 text-slate-900 hover:opacity-80 transition-opacity group">
          <div className="text-sky-500 size-8 group-hover:scale-110 transition-transform duration-200">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"/>
            </svg>
          </div>
          <h2 className="text-lg font-bold">Junior Achievement El Salvador</h2>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex flex-1 justify-center gap-7">
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative text-sm font-semibold pb-1 transition-colors duration-200 group
                  ${isActive ? 'text-sky-500' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {label}
                {/* Animated underline */}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-sky-500 rounded-full transition-all duration-300
                  ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-sky-200 text-sky-500 font-bold text-sm cursor-pointer hover:bg-sky-50 hover:border-sky-300 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
            {locale === 'en' ? 'ES' : 'EN'}
          </button>

          <Link
            href={`/${locale}/volunteers#volunteerForm`}
            className="hidden sm:flex items-center justify-center rounded-xl h-10 px-5 bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-bold hover:from-sky-400 hover:to-sky-500 transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-md shadow-sky-500/30"
          >
            {t('joinUs')}
          </Link>
        </div>
      </div>
    </header>
  );
}