import { createRealisticPlayerPortrait, createTeamLogoSvg } from '../utils/fifaPlayerGenerator';

const createManagerAvatarSvg = (initials = 'MG', bgColor = '#1A56DB', accentColor = '#D9F94D') => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
    <defs>
      <linearGradient id="mg-bg-${initials}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgColor}" />
        <stop offset="100%" stop-color="#070A0F" />
      </linearGradient>
    </defs>
    <rect width="160" height="160" rx="80" fill="url(#mg-bg-${initials})" />
    <circle cx="80" cy="56" r="24" fill="rgba(255,255,255,0.9)" />
    <path d="M 32 146 C 36 106, 56 92, 80 92 C 104 92, 124 106, 128 146 Z" fill="rgba(255,255,255,0.9)" />
    <rect x="52" y="114" width="56" height="22" rx="11" fill="${accentColor}" />
    <text x="80" y="130" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#0F172A" text-anchor="middle">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const DEMO_TOURNAMENT = {
  id: 'demo-tourn-2026',
  name: 'TOTAL SPORTS DEMO 2026',
  sport: 'Football',
  season: 'Demo Showcase',
  location: 'Super Arena (Sandbox)',
  numberOfTeams: 2,
  currency: '$',
  defaultBudget: 5000,
  minIncrement: 100,
  squadFormat: '11s',
  createdAt: '2026-12-01T00:00:00.000Z'
};

export const buildDemoTeams = () => [
  {
    id: 'demo-team-1',
    name: 'Kerala Blasters FC',
    shortName: 'KBF',
    managerName: 'Suresh Menon',
    logoUrl: createTeamLogoSvg('Kerala Blasters FC', 'KBF', '#F59E0B'),
    managerPhotoUrl: createManagerAvatarSvg('SM', '#D97706', '#FEF08A'),
    primaryColor: '#F59E0B',
    secondaryColor: '#0F172A',
    startingBudget: 5000,
    currentBalance: 5000,
    totalSpent: 0,
    playersBought: 0
  },
  {
    id: 'demo-team-2',
    name: 'Mumbai Champions',
    shortName: 'MUM',
    managerName: 'Arjun Verma',
    logoUrl: createTeamLogoSvg('Mumbai Champions', 'MUM', '#1A56DB'),
    managerPhotoUrl: createManagerAvatarSvg('AV', '#1A56DB', '#D9F94D'),
    primaryColor: '#1A56DB',
    secondaryColor: '#0C1220',
    startingBudget: 5000,
    currentBalance: 5000,
    totalSpent: 0,
    playersBought: 0
  }
];

export const buildDemoPlayers = () => [
  {
    id: 'demo-p-1',
    name: 'Cristiano Ronaldo',
    number: 7,
    position: 'ST',
    overallRating: 95,
    basePrice: 800,
    category: 'Forward',
    shortBio: 'Clinical striker with explosive aerial reach and finishing.',
    photoUrl: '/assets/players/showcase_cr7.webp',
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    stats: { pac: 91, sho: 96, pas: 84, dri: 90, def: 42, phy: 88 }
  },
  {
    id: 'demo-p-2',
    name: 'Sahal Abdul Samad',
    number: 18,
    position: 'CAM',
    overallRating: 91,
    basePrice: 600,
    category: 'Midfielder',
    shortBio: 'Creative attacking midfielder with sharp dribbling and vision.',
    photoUrl: '/assets/players/showcase_sahal.webp',
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    stats: { pac: 89, sho: 84, pas: 92, dri: 93, def: 58, phy: 78 }
  },
  {
    id: 'demo-p-3',
    name: 'Wayne Rooney',
    number: 10,
    position: 'ST',
    overallRating: 94,
    basePrice: 750,
    category: 'Forward',
    shortBio: 'Relentless forward known for long-range strikes and leadership.',
    photoUrl: '/assets/players/showcase_roony.webp',
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    stats: { pac: 89, sho: 95, pas: 86, dri: 88, def: 52, phy: 92 }
  },
  {
    id: 'demo-p-4',
    name: 'Paul Pogba',
    number: 6,
    position: 'CM',
    overallRating: 92,
    basePrice: 650,
    category: 'Midfielder',
    shortBio: 'Box-to-box playmaker combining physicality with pinpoint passing.',
    photoUrl: '/assets/players/showcase_pogba.webp',
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    stats: { pac: 83, sho: 88, pas: 93, dri: 91, def: 74, phy: 90 }
  },
  {
    id: 'demo-p-5',
    name: 'Thibaut Courtois',
    number: 1,
    position: 'GK',
    overallRating: 93,
    basePrice: 600,
    category: 'Goalkeeper',
    shortBio: 'Commanding goalkeeper with elite shot-stopping reflexes.',
    photoUrl: '/assets/players/Thibaut-Courtois-Real-Madrid-Goalkeeper-8226.png',
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    stats: { div: 87, han: 91, kic: 80, ref: 94, spd: 48, pos: 91 }
  },
  {
    id: 'demo-p-6',
    name: 'Lionel Messi',
    number: 10,
    position: 'RW',
    overallRating: 96,
    basePrice: 900,
    category: 'Forward',
    shortBio: 'Playmaking genius with unmatched close control and finishing.',
    photoUrl: createRealisticPlayerPortrait('Lionel Messi', 'RW', '#1A56DB'),
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1,
    photoOffsetX: 0,
    photoOffsetY: 0,
    stats: { pac: 88, sho: 95, pas: 96, dri: 97, def: 38, phy: 72 }
  },
  {
    id: 'demo-p-7',
    name: 'Kevin De Bruyne',
    number: 17,
    position: 'CM',
    overallRating: 91,
    basePrice: 700,
    category: 'Midfielder',
    shortBio: 'Masterful orchestrator delivering defense-splitting through balls.',
    photoUrl: createRealisticPlayerPortrait('Kevin De Bruyne', 'CM', '#0EA5E9'),
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1,
    photoOffsetX: 0,
    photoOffsetY: 0,
    stats: { pac: 76, sho: 89, pas: 96, dri: 87, def: 65, phy: 78 }
  },
  {
    id: 'demo-p-8',
    name: 'Virgil van Dijk',
    number: 4,
    position: 'CB',
    overallRating: 90,
    basePrice: 600,
    category: 'Defender',
    shortBio: 'Towering center-back dominant in 1v1 duels and set pieces.',
    photoUrl: createRealisticPlayerPortrait('Virgil van Dijk', 'CB', '#DC2626'),
    presentationPng: '',
    status: 'UPCOMING',
    teamId: null,
    soldPrice: 0,
    photoScale: 1,
    photoOffsetX: 0,
    photoOffsetY: 0,
    stats: { pac: 81, sho: 62, pas: 78, dri: 74, def: 92, phy: 90 }
  }
];
