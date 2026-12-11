export default function manifest() {
  return {
    name: 'TOTAL SPORTS — Live Sports Auction & Broadcast Platform',
    short_name: 'TOTAL SPORTS',
    description:
      'Live tournament player auction console, broadcast-grade player card studio, and dual-screen projector display.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F5F6F2',
    theme_color: '#0F172A',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml'
      }
    ]
  };
}
