import { Poppins, Inter, Bebas_Neue, Oswald } from 'next/font/google';
import './globals.css';
import { getSiteUrl } from '../lib/siteConfig';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap'
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas',
  display: 'swap'
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap'
});

const siteUrl = getSiteUrl();

export const viewport = {
  themeColor: '#0F172A',
  width: 'device-width',
  initialScale: 1
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'TOTAL SPORTS — Live Sports Auction & Broadcast Platform',
    template: '%s | TOTAL SPORTS'
  },
  description:
    'Run professional live football & sports player auctions with real-time club purse tracking, custom broadcast-grade player cards, squad formations, and a synced stage projector display.',
  keywords: [
    'sports auction software',
    'football auction management system',
    'live player auction platform',
    'tournament auction projector display',
    'player card generator',
    'EA FC style player card studio',
    'club purse tracker',
    'Total Sports Auction'
  ],
  applicationName: 'TOTAL SPORTS Auction Platform',
  authors: [{ name: 'Total Sports' }],
  creator: 'Total Sports',
  publisher: 'Total Sports',
  category: 'Sports Software',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'TOTAL SPORTS',
    title: 'TOTAL SPORTS — Live Sports Auction & Broadcast Platform',
    description:
      'Live sports auction console, 1200px broadcast player card studio, squad formation view, and instant dual-screen projector sync.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOTAL SPORTS — Live Sports Auction & Broadcast Platform',
    description:
      'Run live tournament player auctions with real-time club budgets, custom player cards, and synced stage projector screens.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg'
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${bebasNeue.variable} ${oswald.variable}`}
    >
      <body className="antialiased bg-[#F5F6F2] text-[#0F172A]">{children}</body>
    </html>
  );
}
