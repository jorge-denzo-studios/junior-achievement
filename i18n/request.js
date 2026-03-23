import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  const activeLocale = locale || 'es';

  const messages = {
    Hero: (await import(`../messages/${activeLocale}/Hero.json`)).default,
    NavBar: (await import(`../messages/${activeLocale}/NavBar.json`)).default,
    Legacy: (await import(`../messages/${activeLocale}/Legacy.json`)).default,
  };

  return {
    locale: activeLocale,
    messages
  };
});