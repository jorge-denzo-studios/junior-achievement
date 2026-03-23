import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'es'],
  defaultLocale: 'es',
  localePrefix: 'always', 
  localeDetection: false  
});

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
};