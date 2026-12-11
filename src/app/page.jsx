import { LandingPageClient } from '../components/LandingPageClient';
import { getMainAppUrl, getSiteUrl } from '../lib/siteConfig';

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const appUrl = getMainAppUrl();

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'TOTAL SPORTS',
        url: siteUrl,
        logo: `${siteUrl}/favicon.svg`
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'TOTAL SPORTS — Live Sports Auction & Broadcast Platform',
        publisher: {
          '@id': `${siteUrl}/#organization`
        },
        inLanguage: 'en-US'
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#software`,
        name: 'TOTAL SPORTS Auction & Projector Suite',
        applicationCategory: 'SportsApplication',
        operatingSystem: 'Web Browser (Laptop, Desktop, External Projector)',
        url: appUrl,
        description:
          'Professional sports player auction management software featuring real-time club purse tracking, 1200px broadcast-grade player cards, 11s/7s/5s squad formations, and instant dual-screen projector synchronization.',
        screenshot: `${siteUrl}/opengraph-image`,
        featureList: [
          'Live Auction Console with Intro, Bidding, Sold, Unsold & Signing stages',
          'Dual-Screen BroadcastChannel Projector Sync (/projector)',
          'Interactive Card Studio with 5 Themes & 1200px HD WebP/PNG Cutouts',
          '11s, 7s, and 5s Squad Formations & Real-Time Club Budgets',
          'Keyboard Shortcuts (Space, 1-9, S, U, Z, F), Audio FX & CSV Bulk Import'
        ],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I launch and test the Total Sports Auction software?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Click Test Software or Experience Software to open the Admin Control Center and sign in with the pre-filled demo credentials (admin@example.com / admin123 or host@example.com / host123).'
            }
          },
          {
            '@type': 'Question',
            name: 'How does the dual-screen stage projector work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Open Projector View from the Live Auction console to launch the dedicated clutter-free /projector screen on a second monitor or venue projector. Press F for fullscreen and updates sync instantaneously.'
            }
          },
          {
            '@type': 'Question',
            name: 'What player image formats and card themes are supported?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Total Sports supports HD WebP, PNG, JPG, AVIF, and SVG player cutouts up to 1200px along with 5 customizable broadcast card themes and Outfield vs Goalkeeper layouts.'
            }
          },
          {
            '@type': 'Question',
            name: 'What device setup is recommended for live tournament auctions?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A laptop or desktop browser connected to a TV or stage projector is recommended so operators can run the Admin Console with keyboard shortcuts on one display while showing /projector full screen.'
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPageClient />
    </>
  );
}
