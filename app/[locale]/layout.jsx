import NavBar from '../../components/navbar';
import Footer from '../../components/footer';
import ChatWidget from '../../components/chat/ChatWidget';
import './globals.css'; 
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic'; // Esto obliga a Next.js a no cachear el HTML

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!['en', 'es'].includes(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });

  console.log("PARAMS:", params);
  console.log("LOCALE:", locale);
  console.log("MESSAGES:", messages);

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <NavBar />
          {children}
          <ChatWidget />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}