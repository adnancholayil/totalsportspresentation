'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Keyboard,
  Laptop,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Monitor,
  Plus,
  Radio,
  Sparkles,
  Tv,
  User,
  X
} from 'lucide-react';
import { TotalSportsLogo } from './common/TotalSportsLogo';
import { EFootballCard } from './common/EFootballCard';
import { DEFAULT_CARD_THEME } from '../services/storageService';

const SHOWCASE_BASE_THEME = {
  ...DEFAULT_CARD_THEME,
  layoutImageX: 8,
  layoutImageY: 10,
  layoutImageW: 324,
  layoutImageH: 324,
  layoutImageFadeY: 60,
  cardShape: 'eafc24',
  frontSideDesign: 'geometric',
  enableEffects: true,
  fxIntensity: 90,
  fxBgRays: false,
  fxBgParticles: false,
  fxBgPulse: false,
  fxSurfaceSheen: true,
  fxSheenSpeed: 3.2,
  fxSheenLag: 1.8,
  fxSheenSize: 210,
  fxSheenOpacity: 85,
  fxHoloFoil: false,
  fxGlintStars: false,
  fxGlintSpeed: 2.6,
  fxGlintLag: 1.2,
  fxGlintSize: 100,
  fxGlintOpacity: 90,
  fxBorderGleam: false,
  fxBorderPulse: false,
  fxPlayerParallax: false,
  fxPlayerGlow: false,
  fxPlayerHolo: false
};

const GOLD_SHOWCASE_THEME = {
  ...SHOWCASE_BASE_THEME,
  bgGrad1: '#fff3c2',
  bgGrad2: '#e6b856',
  bgGrad3: '#c29029',
  bgGrad4: '#4a3206',
  border1: '#fff4cc',
  border2: '#e6c265',
  border3: '#523403',
  textDark: '#1c1505',
  textLight: '#ffffff',
  accent: '#ffffff'
};

const SHOWCASE_CARDS = [
  {
    id: 'fan-1',
    name: 'CRISTIANO',
    position: 'ST',
    overallRating: 95,
    theme: 'SILVER',
    customThemeOverride: SHOWCASE_BASE_THEME,
    stats: { pac: 91, sho: 96, pas: 84, dri: 90, def: 42, phy: 88 },
    photoUrl: '/assets/players/showcase_cr7.webp',
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    rotate: '-8deg',
    translateY: '20px',
    zIndex: 10,
    hideOnMobile: true
  },
  {
    id: 'fan-2',
    name: 'SAHAL SAMAD',
    position: 'CAM',
    overallRating: 91,
    theme: 'DARK',
    customThemeOverride: SHOWCASE_BASE_THEME,
    stats: { pac: 89, sho: 84, pas: 92, dri: 93, def: 58, phy: 78 },
    photoUrl: '/assets/players/showcase_sahal.webp',
    photoScale: 1.24,
    photoOffsetX: -2,
    photoOffsetY: -2,
    rotate: '-4deg',
    translateY: '8px',
    zIndex: 20,
    hideOnMobile: false
  },
  {
    id: 'fan-3',
    name: 'WAYNE ROONEY',
    position: 'ST',
    overallRating: 94,
    theme: 'GOLD',
    customThemeOverride: GOLD_SHOWCASE_THEME,
    stats: { pac: 89, sho: 95, pas: 86, dri: 88, def: 52, phy: 92 },
    photoUrl: '/assets/players/showcase_roony.webp',
    photoScale: 1.24,
    photoOffsetX: 2,
    photoOffsetY: -2,
    rotate: '0deg',
    translateY: '0px',
    zIndex: 30,
    hideOnMobile: false
  },
  {
    id: 'fan-4',
    name: 'PAUL POGBA',
    position: 'CM',
    overallRating: 92,
    theme: 'ICON',
    customThemeOverride: SHOWCASE_BASE_THEME,
    stats: { pac: 83, sho: 88, pas: 93, dri: 91, def: 74, phy: 90 },
    photoUrl: '/assets/players/showcase_pogba.webp',
    photoScale: 1.24,
    photoOffsetX: -4,
    photoOffsetY: -2,
    rotate: '4deg',
    translateY: '8px',
    zIndex: 20,
    hideOnMobile: false
  },
  {
    id: 'fan-5',
    name: 'COURTOIS',
    position: 'GK',
    overallRating: 93,
    theme: 'PINK',
    customThemeOverride: SHOWCASE_BASE_THEME,
    stats: { pac: 87, sho: 91, pas: 80, dri: 94, def: 48, phy: 91, div: 87, han: 91, kic: 80, ref: 94, spd: 48, pos: 91 },
    photoUrl: '/assets/players/showcase_courtois.webp',
    photoScale: 1.24,
    photoOffsetX: 0,
    photoOffsetY: -2,
    rotate: '8deg',
    translateY: '20px',
    zIndex: 10,
    hideOnMobile: true
  }
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Launch Instant Demo Control Center',
    summary:
      'Click "Test Software" or "Get Demo" to open the interactive Demo Console right away—already loaded with 2 clubs, 2 managers, and showcase players with no login or setup required.',
    tag: 'Instant Demo',
    thumb1: '/assets/tactical_pitch_3d.webp',
    thumb2: '/assets/stedium/stedium2.webp'
  },
  {
    num: '02',
    title: 'Configure Tournament, Clubs & HD Players',
    summary:
      'Set your currency and club budgets in Settings, add teams with logos, upload high-DPI WebP/PNG player cutouts (up to 1200px) or import via CSV—or load built-in demo data in one click.',
    tag: 'Setup & Studio',
    thumb1: '/assets/players/showcase_roony.webp',
    thumb2: '/assets/players/showcase_sahal.webp'
  },
  {
    num: '03',
    title: 'Open the Stage Projector Window (/projector)',
    summary:
      'Click "Projector View" inside Live Auction to open the dedicated clutter-free broadcast screen on your external projector or second monitor. Press F for fullscreen.',
    tag: 'Dual-Screen',
    thumb1: '/assets/stedium/stedium2.webp',
    thumb2: '/assets/tactical_pitch_3d.webp'
  },
  {
    num: '04',
    title: 'Conduct Bidding & Reveal Signings Live',
    summary:
      'Select any upcoming player, advance stages with Space, place rapid club bids with keys 1–9, mark Sold (S) or Unsold (U), and watch the stage display animate with zero manual refresh.',
    tag: 'Live Broadcast',
    thumb1: '/assets/players/showcase_cr7.webp',
    thumb2: '/assets/players/showcase_pogba.webp'
  }
];

const SPEC_ITEMS = [
  { label: 'Frontend Engine', value: 'React 19 + Vite 8 SPA + Framer Motion + Tailwind CSS' },
  { label: 'Backend & Storage', value: 'Node.js + Express + MongoDB + Offline-First LocalStorage & IndexedDB' },
  { label: 'Real-Time Stage Sync', value: 'BroadcastChannel dual-window sync (/admin/auction ↔ /projector)' },
  { label: 'Media & Card Formats', value: 'HD WebP, PNG, JPG, AVIF, SVG (1200px) + CSV Bulk Import' },
  { label: 'Operator Shortcuts', value: 'Space (Stage) • 1–9 (Club Bid) • S (Sold) • U (Unsold) • Z (Undo) • F (Fullscreen)' },
  { label: 'Instant Sandbox Demo', value: '2 Pre-Seeded Clubs & Managers + Showcase Players • Zero Backend Needed' }
];

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'cards', label: 'Card Engine' },
  { id: 'modules', label: 'Features' },
  { id: 'how-it-works', label: 'How to Use' },
  { id: 'specs', label: 'Specs' }
];

const WHATSAPP_NUMBER = '917034887478';

export const LandingPageClient = () => {
  const router = useRouter();
  const [openStep, setOpenStep] = useState(0);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showDeviceModal, setShowDeviceModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', date: '', place: '' });
  const [bookingError, setBookingError] = useState('');
  const [pendingTarget, setPendingTarget] = useState('/demo');
  const [hasAcknowledgedTip, setHasAcknowledgedTip] = useState(false);

  const openTargetApp = (targetPath) => {
    const mappedPath = targetPath === '/admin' || targetPath === '/login'
      ? '/demo'
      : targetPath === '/admin/card-customization'
        ? '/demo/card-customization'
        : targetPath === '/projector'
          ? '/demo/projector'
          : targetPath;

    if (mappedPath === '/demo/projector') {
      window.open('/demo/projector', '_blank', 'noopener,noreferrer');
      return;
    }
    router.push(mappedPath);
  };

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    setMobileNavOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLaunchClick = (targetPath = '/demo') => {
    if (!hasAcknowledgedTip) {
      setPendingTarget(targetPath);
      setShowDeviceModal(true);
      return;
    }
    openTargetApp(targetPath);
  };

  const handleConfirmLaunch = () => {
    setHasAcknowledgedTip(true);
    setShowDeviceModal(false);
    openTargetApp(pendingTarget);
  };

  const handleOpenBookModal = () => {
    setBookingError('');
    setShowBookModal(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const name = bookingForm.name.trim();
    const date = bookingForm.date.trim();
    const place = bookingForm.place.trim();

    if (!name || !date || !place) {
      setBookingError('Please fill in your name, event date, and place.');
      return;
    }

    const message = [
      'Hello Total Sports! I would like to book / register for a Live Auction Event:',
      '',
      `• Name / Tournament: ${name}`,
      `• Event Date: ${date}`,
      `• Place / Venue: ${place}`
    ].join('\n');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setShowBookModal(false);
  };

  return (
    <div
      className="min-h-screen bg-[#F5F6F2] text-[#0F172A] overflow-x-hidden selection:bg-[#D9F94D] selection:text-[#0F172A]"
      style={{ fontFamily: "var(--font-poppins), 'Poppins', system-ui, -apple-system, sans-serif" }}
    >
      <main>
        {/* ══════════════════════════════════════════════════════════════════
            1. HERO SECTION — BRIGHT LIGHT-THEME AUCTION STAGE & CROWD + BLUR UI
        ══════════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-[78svh] sm:min-h-[84vh] lg:min-h-[88vh] w-full overflow-hidden flex flex-col justify-between bg-[#EEF3EF]">
          {/* Crisp Light-Theme Cartoon Live Auction Stage & Crowd Background */}
          <img
            src="/assets/hero_auction_light.webp"
            alt="Bright Stadium Live Football Auction Stage with Cartoon Bidding Crowd"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top sm:object-center"
            style={{ filter: 'brightness(1.02) contrast(1.03) saturate(1.05)' }}
          />

        {/* Light Frosted Bottom Seamless Fade (keeps stage & crowd vivid in upper/mid frame) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(245, 246, 242, 0.24) 0%, rgba(245, 246, 242, 0.0) 24%, rgba(245, 246, 242, 0.14) 50%, rgba(245, 246, 242, 0.92) 84%, #F5F6F2 100%)'
          }}
        />

        {/* ── FLOATING LIGHT FROSTED PILL NAVBAR ── */}
        <header className="relative z-30 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3.5 sm:pt-6">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            {/* Brand */}
            <div className="flex items-center backdrop-blur-xl bg-white/88 border border-white/95 rounded-full pl-1.5 pr-3 sm:pl-2 sm:pr-4 py-1 sm:py-1.5 shadow-sm shrink-0">
              <div className="sm:hidden flex items-center">
                <TotalSportsLogo variant="combo" theme="light" size={28} showSubtitle={false} />
              </div>
              <div className="hidden sm:flex items-center">
                <TotalSportsLogo variant="combo" theme="light" size={34} />
              </div>
            </div>

            {/* Center Frosted Light Pill Nav */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 px-6 py-2.5 rounded-full backdrop-blur-xl bg-white/75 border border-white/90 text-xs font-medium text-slate-700 shadow-sm"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleOpenBookModal}
                className="hidden min-[400px]:inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold text-[#0F172A] backdrop-blur-xl bg-white/88 hover:bg-white border border-white/95 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-[#1A56DB] shrink-0" />
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Register / Book</span>
              </button>
              <button
                type="button"
                onClick={() => handleLaunchClick('/demo')}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#0B1117] bg-[#D9F94D] hover:bg-[#e5ff6e] border border-black/10 transition-all cursor-pointer shadow-md active:scale-95 whitespace-nowrap"
              >
                <span>Get Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-xl bg-white/90 border border-white text-[#0F172A] shadow-sm cursor-pointer shrink-0"
                aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileNavOpen}
              >
                {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Section & Action Dropdown Menu */}
          {mobileNavOpen && (
            <div className="md:hidden mt-2.5 rounded-2xl backdrop-blur-2xl bg-white/95 border border-white shadow-xl p-3.5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="px-3 py-2 rounded-full bg-slate-100 hover:bg-[#D9F94D] text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    handleOpenBookModal();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full text-xs font-semibold text-[#0F172A] bg-slate-100 border border-slate-200 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#1A56DB]" />
                  <span>Register / Book</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    handleLaunchClick('/projector');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0F172A] cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5 text-[#D9F94D]" />
                  <span>Projector</span>
                </button>
              </div>
            </div>
          )}
        </header>

        {/* ── HERO FLOATING FROSTED BADGES + BOTTOM EDITORIAL COPY ── */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pb-6 sm:pb-10 pt-16 sm:pt-28 flex flex-col gap-4 sm:gap-5">
          {/* Top Status Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3 sm:px-3.5 py-1.5 rounded-full backdrop-blur-xl bg-white/85 border border-white/95 shadow-md max-w-full">
              <div className="flex -space-x-2 shrink-0">
                <img
                  src="/assets/players/showcase_roony.webp"
                  alt="Player"
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover object-top bg-[#0C1220] border-2 border-white"
                />
                <img
                  src="/assets/players/showcase_sahal.webp"
                  alt="Player"
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover object-top bg-[#0C1220] border-2 border-white"
                />
                <img
                  src="/assets/players/showcase_cr7.webp"
                  alt="Player"
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover object-top bg-[#0C1220] border-2 border-white"
                />
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-[#0F172A] truncate">
                Total Sports Auction &amp; Projector Suite
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full backdrop-blur-xl bg-white/85 border border-white/95 text-[11px] sm:text-xs font-medium text-[#0F172A] shadow-md">
              <Laptop className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Recommended on Laptop / Desktop</span>
            </div>
          </div>

          {/* Bottom Split: Light Frosted Editorial Headline Left + Frosted Glass CTA Card Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9F94D] text-[#0F172A] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] mb-2.5 sm:mb-3 shadow-sm">
                <span>•</span>
                <span>Total Sports Auction Platform</span>
              </div>
              <h1 className="text-[26px] min-[400px]:text-3xl sm:text-5xl lg:text-[52px] font-bold text-[#0F172A] leading-[1.1] tracking-tight mb-2.5 sm:mb-3">
                Created to bring clubs, bidding, and live broadcast together.
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium max-w-2xl leading-relaxed">
                Run professional sports player auctions with real-time club purse tracking,
                custom EA-style player cards, and a synced stage projector display.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
              <div className="w-full lg:max-w-xs rounded-2xl backdrop-blur-xl bg-white/88 border border-white p-3.5 sm:p-4 shadow-xl">
                <div className="text-[11px] font-medium text-slate-600 mb-2.5 sm:mb-3 leading-relaxed">
                  Try the full interactive Admin Console &amp; Stage Projector demo right now.
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleLaunchClick('/admin')}
                    className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold text-[#0B1117] bg-[#D9F94D] hover:bg-[#e5ff6e] border border-black/10 transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <span>Experience Software</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLaunchClick('/projector')}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    <Tv className="w-3.5 h-3.5 text-[#D9F94D]" />
                    <span>Preview Projector Screen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          2. EDITORIAL STATEMENT SECTION WITH INLINE IMAGE PILLS (MOVA STYLE)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="overview" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9F94D] text-[#0F172A] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-4 sm:mb-6">
            <span>•</span>
            <span>About Total Sports</span>
          </div>

          <h2 className="text-[22px] min-[400px]:text-2xl sm:text-4xl lg:text-[44px] font-semibold text-[#0F172A] leading-[1.28] sm:leading-[1.24] tracking-tight">
            Built for tournament hosts{' '}
            <span className="inline-flex align-middle mx-1 sm:mx-1.5 w-12 sm:w-20 h-7 sm:h-10 rounded-full overflow-hidden border border-black/10 shadow-sm">
              <img
                src="/assets/tactical_pitch_3d.webp"
                alt="Football Pitch"
                className="w-full h-full object-cover"
              />
            </span>{' '}
            who want fast live bidding, crisp player cards,{' '}
            <span className="text-slate-400 font-normal">
              and a real-time{' '}
              <span className="inline-flex align-middle mx-1 w-11 sm:w-16 h-7 sm:h-10 rounded-full overflow-hidden border border-black/10 shadow-sm">
                <img
                  src="/assets/stedium/stedium2.webp"
                  alt="Stadium Screen"
                  className="w-full h-full object-cover"
                />
              </span>{' '}
              stadium projector experience.
            </span>
          </h2>

          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 gap-y-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-slate-400">
            <span>Live Auction Console</span>
            <span>•</span>
            <span>Dual-Screen Projector</span>
            <span>•</span>
            <span>Card Studio</span>
            <span>•</span>
            <span>Squad Formations</span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          3. DARK NAVY BLURRED SHOWCASE + 5-CARD FAN (Live Shine + Hover + Mobile-Fit Fan)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="cards" className="px-3 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <div className="relative max-w-7xl mx-auto rounded-[24px] sm:rounded-[36px] bg-[#0B0E14] text-white overflow-hidden pt-6 sm:pt-8 pb-0 px-3 sm:px-10 border border-white/10 shadow-2xl">
          {/* Ambient Blurred Color Orbs */}
          <div className="absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-blue-600/20 blur-[110px] pointer-events-none" />
          <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-amber-500/15 blur-[110px] pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-emerald-500/15 blur-[120px] pointer-events-none" />

          {/* Floating Frosted Blur Tags (Left & Right, Desktop) */}
          <div className="hidden lg:flex items-center gap-2 absolute top-10 left-10 px-3.5 py-1.5 rounded-full backdrop-blur-xl bg-emerald-400/20 border border-emerald-300/30 text-xs font-semibold text-emerald-200 shadow-lg">
            <span>Bid +₹500</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
          <div className="hidden lg:flex items-center gap-2 absolute top-14 right-10 px-3.5 py-1.5 rounded-full backdrop-blur-xl bg-rose-400/20 border border-rose-300/30 text-xs font-semibold text-rose-200 shadow-lg">
            <span>SOLD! Live Sync</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          {/* Centered Intro */}
          <div className="relative z-20 max-w-2xl mx-auto text-center mb-4 sm:mb-5 px-1">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full backdrop-blur-md bg-white/10 border border-white/15 text-[10px] sm:text-[11px] font-medium text-slate-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D9F94D] shrink-0" />
              <span>Interactive Card Studio — 5 Themes &amp; Custom Shapes</span>
            </div>
            <h2 className="text-xl min-[400px]:text-2xl sm:text-4xl lg:text-[36px] font-bold tracking-tight leading-tight mb-2">
              Showcase Every Player with{' '}
              <span className="font-normal text-slate-300">Broadcast-Grade Cards</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-3.5">
              Upload HD player cutouts (WebP, PNG, JPG, SVG), customize metallic gradients,
              textures, and Outfield vs Goalkeeper themes, and watch them animate live on the
              projector.
            </p>

            {/* Clean Centered CTA (Above cards, zero overlap) */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => handleLaunchClick('/admin/card-customization')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/95 text-[#0F172A] text-xs sm:text-sm font-semibold shadow-2xl border border-white hover:scale-105 transition-transform cursor-pointer"
              >
                <span>Test Card Studio</span>
                <span className="w-5 h-5 rounded-full bg-[#D9F94D] flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0F172A]" />
                </span>
              </button>
            </div>
          </div>

          {/* 3-Card Mobile / 5-Card Desktop Fanned Arc Showcase (Responsive Box Sizing prevents Edge Clipping) */}
          <div className="relative z-20 flex items-end justify-center pt-2 pb-0 -mb-5 min-[400px]:-mb-6 sm:-mb-8 lg:-mb-10 overflow-visible">
            {SHOWCASE_CARDS.map((card) => {
              const isHovered = hoveredCardId === card.id;
              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setHoveredCardId(card.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  className={`${
                    card.hideOnMobile ? 'hidden md:flex' : 'flex'
                  } relative flex-col items-center justify-end shrink-0 transition-all duration-300 ease-out cursor-pointer -mx-2.5 min-[400px]:-mx-2 sm:-mx-2.5 first:ml-0 last:mr-0`}
                  style={{
                    transform: isHovered
                      ? 'rotate(0deg) translateY(-16px) scale(1.06)'
                      : `rotate(${card.rotate}) translateY(${card.translateY})`,
                    zIndex: isHovered ? 50 : card.zIndex,
                    filter: isHovered
                      ? 'drop-shadow(0 18px 34px rgba(251, 191, 36, 0.32))'
                      : 'none'
                  }}
                >
                  <div className="relative w-[114px] h-[157px] min-[400px]:w-[136px] min-[400px]:h-[187px] sm:w-[172px] sm:h-[237px] md:w-[144px] md:h-[198px] lg:w-[184px] lg:h-[253px] xl:w-[218px] xl:h-[299px]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 origin-top scale-[0.524] min-[400px]:scale-[0.625] sm:scale-[0.79] md:scale-[0.662] lg:scale-[0.845] xl:scale-100">
                      <EFootballCard
                        player={card}
                        size={0.68}
                        theme={card.theme}
                        customThemeOverride={card.customThemeOverride}
                        disableBackdrop={true}
                        centerVisual={true}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. BENTO GRID: CORE MODULES & BLURRED OVERLAY CARDS (MOVA STYLE)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="modules" className="pb-12 sm:pb-24 px-3.5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9F94D] text-[#0F172A] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-2.5 sm:mb-3">
                <span>•</span>
                <span>Platform Modules</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight leading-tight max-w-xl">
                Explore auction control, projector display, and squad tools.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleLaunchClick('/admin')}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 bg-white text-xs font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <span>Open Admin App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            {/* Large Feature Card with Stadium Photo & Blurred Glass Overlay */}
            <div className="md:col-span-6 relative rounded-3xl overflow-hidden min-h-[290px] sm:min-h-[380px] group border border-black/10 shadow-sm">
              <img
                src="/assets/stedium/stedium2.webp"
                alt="Stadium Broadcast Stage"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(7,10,15,0.25) 0%, rgba(7,10,15,0.85) 100%)'
                }}
              />
              <div className="relative z-10 h-full p-4 sm:p-6 flex flex-col justify-between gap-8">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full backdrop-blur-md bg-white/15 border border-white/25 text-[11px] font-semibold text-white uppercase tracking-wider">
                    Broadcast Engine
                  </span>
                  <Radio className="w-4 h-4 text-[#D9F94D] animate-pulse" />
                </div>

                <div className="rounded-2xl backdrop-blur-xl bg-black/45 border border-white/15 p-4 sm:p-5">
                  <h3 className="text-base sm:text-xl font-semibold text-white mb-1.5">
                    Live Auction + Stage Projector Sync
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Advance stages (Intro, Bidding, Sold, Unsold, Signing), undo bids or revert
                    deals, and sync every update live to <code className="text-[#D9F94D]">/projector</code>.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column Split */}
            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Dark Metric Card */}
              <div className="rounded-3xl bg-[#0B0E14] text-white p-5 sm:p-6 flex flex-col justify-between min-h-[160px] sm:min-h-[185px] border border-white/10 shadow-sm">
                <div>
                  <div className="text-4xl sm:text-5xl font-bold tracking-tight">
                    1200<span className="text-[#D9F94D]">px</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    HD WebP &amp; SVG Player Cutout Rendering
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-xs font-medium text-slate-300">
                    Retina-Sharp Cards
                  </span>
                  <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold text-[#D9F94D]">
                    HD
                  </span>
                </div>
              </div>

              {/* Tactical Pitch Card */}
              <div className="relative rounded-3xl overflow-hidden min-h-[175px] sm:min-h-[185px] border border-black/10 shadow-sm">
                <img
                  src="/assets/tactical_pitch_3d.webp"
                  alt="Tactical Pitch Squad"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
                <div className="relative z-10 h-full p-5 flex flex-col justify-between gap-8">
                  <span className="self-start px-3 py-1 rounded-full backdrop-blur-md bg-white/20 border border-white/25 text-[10px] font-semibold text-white uppercase tracking-wider">
                    Squad Formations
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      11s / 7s / 5s Pitch View
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5">
                      Live club budgets, balances &amp; squad rosters.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Wide Glass Info Card + Circular CTA */}
              <div className="sm:col-span-2 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                    Built-In Audio &amp; Custom Media
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                    Sound FX, Sponsor Ticker &amp; CSV Player Import
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Includes Web Audio reveal/gavel sounds, custom sponsor ATM cards, and bulk CSV upload.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleLaunchClick('/admin')}
                  className="w-full sm:w-11 h-11 rounded-full bg-[#0F172A] text-white flex items-center justify-center gap-2 shrink-0 hover:bg-blue-600 transition-colors cursor-pointer text-xs font-semibold"
                  aria-label="Open Live App"
                >
                  <span className="sm:hidden">Launch Live App</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. HOW TO USE ACCORDION (MOVA 01-04 EXPANDABLE GUIDE)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="pb-12 sm:pb-24 px-3.5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end mb-6 sm:mb-8">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9F94D] text-[#0F172A] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider">
                <span>•</span>
                <span>How to Use</span>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-2xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight leading-tight">
                Using the software{' '}
                <span className="inline-flex align-middle mx-1 w-11 sm:w-12 h-7 sm:h-8 rounded-full overflow-hidden border border-black/10">
                  <img
                    src="/assets/tactical_pitch_3d.webp"
                    alt="Ground"
                    className="w-full h-full object-cover"
                  />
                </span>{' '}
                is simple. Everything starts in 4 steps.
              </h2>
            </div>
          </div>

          <div className="border-t border-slate-300">
            {HOW_IT_WORKS_STEPS.map((item, index) => {
              const isOpen = openStep === index;
              return (
                <div key={item.num} className="border-b border-slate-300">
                  <button
                    type="button"
                    onClick={() => setOpenStep(isOpen ? -1 : index)}
                    className="w-full py-4 sm:py-6 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 sm:gap-8 min-w-0">
                      <span className="text-xs font-semibold text-slate-400 w-6 shrink-0">
                        {item.num}
                      </span>
                      <span className="text-sm sm:text-xl font-semibold text-[#0F172A] group-hover:text-blue-600 transition-colors leading-snug">
                        {item.title}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center shrink-0 text-slate-600 group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 sm:pb-6 pl-0 sm:pl-14 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
                      <div className="md:col-span-4 flex items-center gap-3">
                        <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-2xl overflow-hidden bg-[#0C1220] border border-slate-200 shrink-0">
                          <img
                            src={item.thumb1}
                            alt={item.title}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-2xl overflow-hidden bg-[#0C1220] border border-slate-200 shrink-0">
                          <img
                            src={item.thumb2}
                            alt={item.tag}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-6">
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                          {item.summary}
                        </p>
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                          {item.tag}
                        </span>
                      </div>

                      <div className="md:col-span-2 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() => handleLaunchClick('/admin')}
                          className="w-full md:w-11 h-10 md:h-11 rounded-full bg-[#0F172A] text-white flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors cursor-pointer text-xs font-semibold"
                          title="Try this step in the app"
                        >
                          <span className="md:hidden">Try This Step in Demo</span>
                          <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          6. DARK TECHNICAL SPECS & DESKTOP RECOMMENDATION BLOCK (MOVA DARK SECTION)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="specs" className="px-3 sm:px-6 lg:px-8 pb-12 sm:pb-24">
        <div className="relative max-w-7xl mx-auto rounded-[24px] sm:rounded-[36px] bg-[#0B0E14] text-white p-5 sm:p-10 lg:p-14 border border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-blue-500/15 blur-[120px] pointer-events-none" />

          {/* Top Row */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start pb-6 sm:pb-8 border-b border-white/10">
            <div className="lg:col-span-7">
              <h2 className="text-xl sm:text-4xl font-semibold tracking-tight leading-tight">
                System Specifications — Ready for Live Events
              </h2>
            </div>
            <div className="lg:col-span-5 text-xs sm:text-sm text-slate-400 leading-relaxed">
              Engineered with React, Vite, Node.js, Express, and MongoDB—paired with instant
              client-side persistence and BroadcastChannel dual-screen sync.
            </div>
          </div>

          {/* Middle Highlight Row */}
          <div className="relative z-10 py-6 sm:py-8 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                {['React 19 + Vite', 'Node + MongoDB', 'BroadcastChannel', 'HD WebP Cards'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="px-3 py-1 rounded-full backdrop-blur-md bg-white/10 border border-white/15 text-[11px] font-medium text-slate-200"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>

              <div className="rounded-2xl backdrop-blur-xl bg-white/5 border border-white/15 p-3.5 sm:p-4 flex items-start gap-3">
                <Monitor className="w-5 h-5 text-[#D9F94D] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white">Best Event Setup:</strong> Use a Laptop or
                  Desktop connected to a projector or TV. Keep the Admin Console on your primary
                  display and open <code className="text-[#D9F94D]">/projector</code> on the stage
                  screen.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4">
              <div className="w-full lg:max-w-sm h-32 sm:h-36 rounded-2xl overflow-hidden border border-white/15 relative">
                <img
                  src="/assets/stedium/stedium2.webp"
                  alt="Stage Projector Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent flex items-end p-3.5">
                  <span className="text-xs font-medium text-white">
                    Full-Screen Stadium Broadcast Theme
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchClick('/admin')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#0B1117] bg-[#D9F94D] hover:bg-[#e5ff6e] transition-all cursor-pointer"
              >
                <span>Test Software Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Spec Table */}
          <div className="relative z-10 pt-6 sm:pt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {SPEC_ITEMS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl bg-white/5 border border-white/10 p-3.5 sm:p-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D9F94D] mb-1">
                  {spec.label}
                </div>
                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </main>

      {/* ══════════════════════════════════════════════════════════════════
          7. EDITORIAL FOOTER + OVERSIZED WATERMARK (MOVA STYLE)
      ══════════════════════════════════════════════════════════════════ */}
      <footer className="px-3.5 sm:px-6 lg:px-8 pt-2 sm:pt-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start pb-8 sm:pb-10">
            <div className="md:col-span-5 grid grid-cols-2 sm:flex items-center gap-3">
              <div className="w-full sm:w-28 h-20 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src="/assets/tactical_pitch_3d.webp"
                  alt="Pitch"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full sm:w-28 h-20 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src="/assets/stedium/stedium2.webp"
                  alt="Arena"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
              <p className="text-sm sm:text-xl font-medium text-[#0F172A] max-w-md leading-snug">
                A modern sports auction platform built for clubs, hosts, and live stadium
                screens.
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleOpenBookModal}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#0F172A] bg-white border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Book Event</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLaunchClick('/demo')}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#0F172A] hover:bg-blue-600 transition-colors cursor-pointer"
                >
                  <span>Try Live Demo</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 py-4 border-t border-slate-200 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="hover:text-[#0F172A] transition-colors cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div>Recommended: Laptop or Desktop Browser</div>
          </div>

          {/* Oversized Watermark */}
          <div
            className="mt-4 text-center font-extrabold tracking-tight text-slate-200/80 select-none leading-none overflow-hidden uppercase"
            style={{ fontSize: 'clamp(30px, 10.2vw, 148px)' }}
          >
            TOTAL SPORTS.
          </div>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════════════════════════
          FIRST-CLICK LAPTOP / DESKTOP RECOMMENDATION MODAL
      ══════════════════════════════════════════════════════════════════ */}
      {showDeviceModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3.5 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-lg max-h-[92dvh] overflow-y-auto my-auto rounded-3xl border border-white/15 bg-[#0D1322]/95 backdrop-blur-2xl text-white p-5 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowDeviceModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#D9F94D]/15 border border-[#D9F94D]/35 flex items-center justify-center mb-4">
              <Laptop className="w-6 h-6 text-[#D9F94D]" />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              Laptop or Desktop Recommended
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              For the real auction experience, we recommend a{' '}
              <strong className="text-white">Laptop or Desktop</strong> so you can run the Admin
              Console alongside the separate <code className="text-[#D9F94D]">/projector</code>{' '}
              window and keyboard shortcuts.
            </p>

            <div className="rounded-2xl border border-white/10 bg-black/35 p-4 mb-5 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2 text-[#D9F94D] font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Interactive Demo Mode (No Setup Needed)</span>
              </div>
              <div className="pl-6 space-y-1 text-slate-300">
                <div>Pre-loaded with 2 clubs, 2 managers, and showcase players.</div>
                <div>View clubs/players, place live bids, and test the synced Projector screen.</div>
              </div>
              <div className="flex items-center gap-2 pt-1 text-blue-300">
                <Keyboard className="w-4 h-4 shrink-0" />
                <span>
                  Shortcuts: <code className="text-white">Space</code> Stage •{' '}
                  <code className="text-white">1–2</code> Bid • <code className="text-white">S</code>{' '}
                  Sold • <code className="text-white">F</code> Fullscreen
                </span>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowDeviceModal(false)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-slate-300 border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
              >
                Stay Here
              </button>
              <button
                type="button"
                onClick={handleConfirmLaunch}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#0B1117] bg-[#D9F94D] hover:bg-[#e5ff6e] transition-all cursor-pointer"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          REGISTER / BOOK TOURNAMENT MODAL → DIRECT TO WHATSAPP
      ══════════════════════════════════════════════════════════════════ */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3.5 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-md max-h-[92dvh] overflow-y-auto my-auto rounded-3xl border border-white/15 bg-[#0D1322]/95 backdrop-blur-2xl text-white p-5 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowBookModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#D9F94D]/15 border border-[#D9F94D]/35 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-[#D9F94D]" />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">
              Book or Register Your Event
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
              Share 3 quick details below to send your booking request straight to WhatsApp.
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 mb-1.5">
                  <User className="w-3.5 h-3.5 text-[#D9F94D]" />
                  <span>1. Your Name / Tournament Name</span>
                </label>
                <input
                  type="text"
                  required
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Adnan • Super Premier League"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9F94D]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D9F94D]" />
                  <span>2. Event Date</span>
                </label>
                <input
                  type="date"
                  required
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm((prev) => ({ ...prev, date: e.target.value }))}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#D9F94D] [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D9F94D]" />
                  <span>3. Place / Venue</span>
                </label>
                <input
                  type="text"
                  required
                  value={bookingForm.place}
                  onChange={(e) => setBookingForm((prev) => ({ ...prev, place: e.target.value }))}
                  placeholder="e.g. Kozhikode, Kerala"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9F94D]"
                />
              </div>

              {bookingError && (
                <div className="text-xs text-rose-400 font-medium">{bookingError}</div>
              )}

              <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-slate-300 border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#0B1117] bg-[#D9F94D] hover:bg-[#e5ff6e] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
