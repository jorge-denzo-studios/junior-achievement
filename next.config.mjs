import createNextIntlPlugin from 'next-intl/plugin';

// El plugin busca por defecto en './i18n/request.js'
// Si no lo encuentra, vamos a forzarlo así:
const withNextIntl = createNextIntlPlugin('./i18n/request.js');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Aquí puedes poner tus otras configuraciones
};

export default withNextIntl(nextConfig);