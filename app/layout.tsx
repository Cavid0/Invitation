import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://wedus.vercel.app'),
  title: 'Onlayn toy dəvətnaməsi hazırla | Dəvətnamə',
  description:
    'Pulsuz onlayn toy dəvətnaməsi: 34 dizayn, açılan zərf, geri sayım, xəritə və musiqi. Adları yazın, elektron dəvətnamənin linkini qonaqlara göndərin.',
  keywords: [
    'dəvətnamə', 'devetname', 'toy dəvətnaməsi', 'toy devetnamesi', 'onlayn dəvətnamə', 'onlayn devetname',
    'elektron dəvətnamə', 'rəqəmsal dəvətnamə', 'dəvətnamə hazırlamaq', 'online wedding invitation', 'digital wedding invitation'
  ],
  openGraph: {
    title: 'Onlayn toy dəvətnaməsi hazırla',
    description: '34 dizayn, açılan zərf, geri sayım, xəritə və musiqi. Bir linklə qonaqlara göndərin.',
    url: '/',
    siteName: 'Dəvətnamə',
    locale: 'az_AZ',
    type: 'website'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#CDD3C9',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Literata:opsz,wght@7..72,400;7..72,500&family=Manrope:wght@400;500;600;700&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
