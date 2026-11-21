import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Adimire Ent — Transforming Ideas Into Intelligent Digital Solutions',
    template: '%s | Adimire Ent',
  },
  description:
    'Adimire Ent engineers innovative software, intelligent platforms and scalable digital experiences that help businesses move forward.',
  keywords: [
    'Adimire Ent',
    'Adimire',
    'Enterprise Software Development',
    'Digital Transformation',
    'Custom Software Development',
    'AI & Automation',
    'Cloud Computing',
    'Next.js Enterprise Platforms',
    'PropSpace Real Estate OS',
    'MedPulse Hospital Management',
    'KisanSetu Farmer Platform',
    'DineFlow Restaurant POS',
  ],
  authors: [{ name: 'Adimire Ent', url: 'https://www.adimire.com' }],
  creator: 'Adimire Ent',
  metadataBase: new URL('https://www.adimire.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.adimire.com',
    title: 'Adimire Ent — Transforming Ideas Into Intelligent Digital Solutions',
    description:
      'We engineer innovative software, intelligent platforms and scalable digital experiences that help businesses move forward.',
    siteName: 'Adimire Ent',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adimire Ent — Transforming Ideas Into Intelligent Digital Solutions',
    description:
      'We engineer innovative software, intelligent platforms and scalable digital experiences that help businesses move forward.',
  },
};

export const viewport: Viewport = {
  themeColor: '#111318',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-text-primary antialiased selection:bg-accent-orange selection:text-white min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
