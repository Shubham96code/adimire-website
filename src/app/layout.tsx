import type { Metadata, Viewport } from 'next';
import { Manrope, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Adimire Ent — Software Engineering, Cloud & AI Solutions',
    template: '%s | Adimire Ent',
  },
  description:
    'Adimire Ent engineers scalable web applications, mobile platforms, AI pipelines, cloud infrastructure, and bespoke enterprise software.',
  keywords: [
    'Adimire Ent',
    'Software Engineering Pune',
    'Next.js Web Development',
    'Mobile App Development',
    'AI & Machine Learning',
    'Cloud Computing & DevOps',
    'SaaS Development',
    'UI/UX Design',
    'Custom Software Development',
  ],
  authors: [{ name: 'Adimire Ent', url: 'https://www.adimire.com' }],
  creator: 'Adimire Ent',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'https://adimire-website.vercel.app'
  ),
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://adimire-website.vercel.app',
    title: 'Adimire Ent — Software Engineering, Cloud & AI Solutions',
    description:
      'We engineer modern web applications, mobile platforms, cloud systems, and tailored enterprise software.',
    siteName: 'Adimire Ent',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adimire Ent — Software Engineering, Cloud & AI Solutions',
    description:
      'We engineer modern web applications, mobile platforms, cloud systems, and tailored enterprise software.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A1628',
  width: 'device-width',
  initialScale: 1,
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Adimire Ent',
  url: 'https://www.adimire.com',
  email: 'hrd@adimire.com',
  telephone: '+91-9766188988',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office No. 201, Navale Icon, Near Navale Bridge, Narhe',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411041',
    addressCountry: 'IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#050B16] text-slate-100 antialiased selection:bg-cyan-400 selection:text-[#040814] min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
