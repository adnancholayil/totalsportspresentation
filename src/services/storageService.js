import { broadcastBus } from '../utils/broadcastChannel';
import { createRealisticPlayerPortrait } from '../utils/fifaPlayerGenerator';
import { DEMO_TOURNAMENT, buildDemoTeams, buildDemoPlayers } from '../demo/demoSeed';

const KEYS = {
  TOURNAMENT:         'spl_demo_tournament_v1',
  TEAMS:              'spl_demo_teams_v1',
  PLAYERS:            'spl_demo_players_v1',
  AUCTION_STATE:      'spl_demo_auction_state_v1',
  AUCTION_HISTORY:    'spl_demo_auction_history_v1',
  AUTH:               'spl_demo_auth_user_v1',
  SETTINGS:           'spl_demo_app_settings_v1',
  PROJECTOR_SETTINGS: 'spl_demo_projector_settings_v1',
  CARD_THEME:         'spl_demo_card_theme_v1',
  GK_CARD_THEME:      'spl_demo_gk_card_theme_v1',
  SEEDED:             'spl_demo_seeded_v1',
  AUDIO_MUTED:        'spl_demo_audio_muted_v1'
};

const DEFAULT_PROJECTOR_SETTINGS = {
  mode: 'AUTO',
  showManagerBalance: true,
  showLiveTicker: true,
  showSquadSummary: true,
  showPlayerAttributes: true,
  showBasePrice: true,
  showSoldBadge: true,
  showTeamLogos: true,
  customTickerText: 'TOTAL SPORTS DEMO 2026 • INTERACTIVE LIVE AUCTION & STAGE BROADCAST',
  selectedTeamId: '',
  screenTheme: 'DEFAULT',
  bgImage: '',
  bgFilter1: '#060503',
  bgFilter2: '#1c1404',
  bgFilterOpacity1: 85,
  bgFilterOpacity2: 90,
  panelBgColor: '#000000',
  panelBgOpacity: 50,
  panelBorderColor: '#ffffff',
  panelBorderOpacity: 10,
  ambientShadowOpacity: 20,
  squadFormat: '11s',
  homeMediaUrl: '',
  homeMediaName: '',
  homeMediaType: 'none',
  homeMediaCustom: false,
  homeMediaFullScreen: true,
  homeMediaFit: 'cover',
  showLogoOnHomeMedia: true,
  logoBackgroundBadge: true,
  showSponsors: false,
  showSponsorsOnAllScreens: false,
  sponsors: [],
  introCardFlip: false
};

export const DEFAULT_CARD_THEME = {
  bgGrad1: '#fff3c2',
  bgGrad2: '#e6b856',
  bgGrad3: '#c29029',
  bgGrad4: '#4a3206',
  border1: '#fff4cc',
  border2: '#e6c265',
  border3: '#523403',
  textDark: '#1c1505',
  textLight: '#ffffff',
  accent: '#fff',
  layoutRatingX: 55,
  layoutRatingY: 90,
  layoutPositionGapY: 25,
  layoutPositionX: 0,
  layoutLogosGapY: 15,
  layoutClubLogoGapY: 8,
  layoutLogosX: 0,
  layoutFlagWidth: 36,
  layoutFlagHeight: 24,
  layoutClubLogoSize: 28,
  layoutNameX: 160,
  layoutNameY: 280,
  layoutNameFontSize: 40,
  layoutImageX: 40,
  layoutImageY: 50,
  layoutImageW: 280,
  layoutImageH: 280,
  layoutImageFadeY: 55,
  layoutShadowY: 220,
  layoutShadowOpacity: 60,
  layoutRatingSize: 52,
  layoutPositionSize: 18,
  layoutStatNumSize: 18,
  layoutStatLabelSize: 18,
  layoutLogoScale: 100,
  cardShape: 'eafc24',
  layoutStatsX: 160,
  layoutStatsY: 315,
  layoutStatsGapX: 40,
  layoutStatsGapY: 30,
  showRating: true,
  showLogos: true,
  showName: true,
  showStats: true,
  frontSideDesign: 'geometric',
  backSideDesign: 'geometric',
  backSideLogoX: 160,
  backSideLogoY: 200,
  backSideLogoScale: 100,
  showBackSideLogo: true,
  backSideTextX: 160,
  backSideTextY: 315,
  backSideTextSize: 22,
  showBackSideText: true,
  enableEffects: true,
  fxIntensity: 100,
  fxPlayerGlow: true,
  fxPlayerParallax: true,
  fxPlayerHolo: false,
  fxBgRays: true,
  fxBgParticles: true,
  fxBgPulse: true,
  fxSurfaceSheen: true,
  fxSheenSpeed: 3.5,
  fxSheenSize: 220,
  fxSheenOpacity: 85,
  fxSheenLag: 1.5,
  fxHoloFoil: false,
  fxGlintStars: true,
  fxGlintSpeed: 2.6,
  fxGlintSize: 100,
  fxGlintOpacity: 90,
  fxGlintLag: 1.2,
  fxBorderGleam: true,
  fxBorderPulse: false
};

export const DEFAULT_GK_CARD_THEME = {
  ...DEFAULT_CARD_THEME,
  bgGrad1: '#e6fffa',
  bgGrad2: '#34d399',
  bgGrad3: '#059669',
  bgGrad4: '#064e3b',
  border1: '#a7f3d0',
  border2: '#10b981',
  border3: '#022c22',
  textDark: '#064e3b',
  textLight: '#ffffff',
  accent: '#34d399',
  frontSideDesign: 'modern',
  cardShape: 'eafc24'
};

const INITIAL_AUCTION_STATE = {
  stage: 'IDLE',
  currentPlayerId: null,
  currentBid: 0,
  leadingTeamId: null,
  bidHistory: [],
  timer: 10
};

const hasWindow = () => typeof window !== 'undefined' && typeof localStorage !== 'undefined';

export const storageService = {
  isDemoMode: true,

  init() {
    if (!hasWindow()) return;

    if (!localStorage.getItem(KEYS.SEEDED)) {
      this.seedDemoData();
      return;
    }

    if (!localStorage.getItem(KEYS.TOURNAMENT)) {
      localStorage.setItem(KEYS.TOURNAMENT, JSON.stringify(DEMO_TOURNAMENT));
    }
    if (!localStorage.getItem(KEYS.TEAMS)) {
      localStorage.setItem(KEYS.TEAMS, JSON.stringify(buildDemoTeams()));
    }
    if (!localStorage.getItem(KEYS.PLAYERS)) {
      localStorage.setItem(KEYS.PLAYERS, JSON.stringify(buildDemoPlayers()));
    }
    if (!localStorage.getItem(KEYS.AUCTION_STATE)) {
      localStorage.setItem(KEYS.AUCTION_STATE, JSON.stringify(INITIAL_AUCTION_STATE));
    }
    if (!localStorage.getItem(KEYS.AUCTION_HISTORY)) {
      localStorage.setItem(KEYS.AUCTION_HISTORY, JSON.stringify([]));
    }
  },

  seedDemoData() {
    if (!hasWindow()) return;
    localStorage.setItem(KEYS.TOURNAMENT, JSON.stringify(DEMO_TOURNAMENT));
    localStorage.setItem(KEYS.TEAMS, JSON.stringify(buildDemoTeams()));
    localStorage.setItem(KEYS.PLAYERS, JSON.stringify(buildDemoPlayers()));
    localStorage.setItem(KEYS.AUCTION_STATE, JSON.stringify(INITIAL_AUCTION_STATE));
    localStorage.setItem(KEYS.AUCTION_HISTORY, JSON.stringify([]));
    localStorage.setItem(KEYS.PROJECTOR_SETTINGS, JSON.stringify(DEFAULT_PROJECTOR_SETTINGS));
    localStorage.setItem(KEYS.SEEDED, 'true');
  },

  resetDemoSession() {
    if (!hasWindow()) return;
    this.seedDemoData();
    try { window.dispatchEvent(new Event('tournament-updated')); } catch {}
    try { window.dispatchEvent(new Event('teams-updated')); } catch {}
    try { window.dispatchEvent(new Event('players-updated')); } catch {}
    try { window.dispatchEvent(new Event('auction-state-updated')); } catch {}
    try { window.dispatchEvent(new Event('history-updated')); } catch {}
    try { window.dispatchEvent(new Event('storage')); } catch {}
    try { broadcastBus.publish('AUCTION_STATE_UPDATED', INITIAL_AUCTION_STATE); } catch {}
    try { broadcastBus.publish('TOURNAMENT_UPDATED', DEMO_TOURNAMENT); } catch {}
  },

  getTournament() {
    if (!hasWindow()) return DEMO_TOURNAMENT;
    this.init();
    return JSON.parse(localStorage.getItem(KEYS.TOURNAMENT) || 'null') || DEMO_TOURNAMENT;
  },

  // Read-only locked for Tournament details in Demo Mode
  saveTournament() {
    return this.getTournament();
  },

  getCurrency() {
    return this.getTournament()?.currency || '$';
  },

  saveCurrency() {
    return this.getTournament();
  },

  getTeams() {
    if (!hasWindow()) return buildDemoTeams();
    this.init();
    let teams = JSON.parse(localStorage.getItem(KEYS.TEAMS) || '[]');
    const players = JSON.parse(localStorage.getItem(KEYS.PLAYERS) || '[]');
    let updated = false;

    teams = teams.map((t) => {
      const teamPlayers = Array.isArray(players)
        ? players.filter((p) => p.teamId === t.id && p.status === 'SOLD')
        : [];
      const calculatedSpent = teamPlayers.reduce((sum, p) => sum + (Number(p.soldPrice) || 0), 0);
      const actualSpent =
        typeof t.totalSpent === 'number' && t.totalSpent >= 0
          ? Math.max(t.totalSpent, calculatedSpent)
          : calculatedSpent;
      const startingBudget =
        typeof t.startingBudget === 'number' && t.startingBudget > 0
          ? t.startingBudget
          : DEMO_TOURNAMENT.defaultBudget;
      const expectedBalance = startingBudget - actualSpent;

      if (
        t.currentBalance !== expectedBalance ||
        t.totalSpent !== actualSpent ||
        t.startingBudget !== startingBudget
      ) {
        updated = true;
        return {
          ...t,
          startingBudget,
          totalSpent: actualSpent,
          currentBalance: expectedBalance,
          playersBought: teamPlayers.length > 0 ? teamPlayers.length : t.playersBought || 0
        };
      }
      return t;
    });

    if (updated) {
      localStorage.setItem(KEYS.TEAMS, JSON.stringify(teams));
    }
    return teams;
  },

  saveTeams(teams) {
    if (!hasWindow()) return teams;
    localStorage.setItem(KEYS.TEAMS, JSON.stringify(teams));
    try { window.dispatchEvent(new Event('teams-updated')); } catch {}
    try { window.dispatchEvent(new Event('storage')); } catch {}
    return teams;
  },

  getPlayers() {
    if (!hasWindow()) return buildDemoPlayers();
    this.init();
    const players = JSON.parse(localStorage.getItem(KEYS.PLAYERS) || '[]');
    return players.map((p) => ({
      ...p,
      photoUrl: p.photoUrl || createRealisticPlayerPortrait(p.name, p.position)
    }));
  },

  savePlayers(players) {
    if (!hasWindow()) return players;
    localStorage.setItem(KEYS.PLAYERS, JSON.stringify(players));
    try { window.dispatchEvent(new Event('players-updated')); } catch {}
    try { window.dispatchEvent(new Event('storage')); } catch {}
    return players;
  },

  getAuctionState() {
    if (!hasWindow()) return INITIAL_AUCTION_STATE;
    this.init();
    return JSON.parse(localStorage.getItem(KEYS.AUCTION_STATE) || 'null') || INITIAL_AUCTION_STATE;
  },

  saveAuctionState(state) {
    if (!hasWindow()) return state;
    localStorage.setItem(KEYS.AUCTION_STATE, JSON.stringify(state));
    try { window.dispatchEvent(new Event('auction-state-updated')); } catch {}
    try { window.dispatchEvent(new Event('storage')); } catch {}
    return state;
  },

  getAuctionHistory() {
    if (!hasWindow()) return [];
    this.init();
    return JSON.parse(localStorage.getItem(KEYS.AUCTION_HISTORY) || '[]');
  },

  saveAuctionHistory(history) {
    if (!hasWindow()) return history;
    localStorage.setItem(KEYS.AUCTION_HISTORY, JSON.stringify(history));
    try { window.dispatchEvent(new Event('history-updated')); } catch {}
    try { window.dispatchEvent(new Event('storage')); } catch {}
    return history;
  },

  getProjectorSettings() {
    if (!hasWindow()) return DEFAULT_PROJECTOR_SETTINGS;
    const saved = JSON.parse(localStorage.getItem(KEYS.PROJECTOR_SETTINGS) || 'null');
    return saved ? { ...DEFAULT_PROJECTOR_SETTINGS, ...saved } : DEFAULT_PROJECTOR_SETTINGS;
  },

  saveProjectorSettings(settings) {
    if (!hasWindow()) return settings;
    const merged = { ...DEFAULT_PROJECTOR_SETTINGS, ...settings };
    localStorage.setItem(KEYS.PROJECTOR_SETTINGS, JSON.stringify(merged));
    try { window.dispatchEvent(new Event('storage')); } catch {}
    try { broadcastBus.publish('PROJECTOR_SETTINGS_UPDATED', merged); } catch {}
    return merged;
  },

  getSquadFormat() {
    return this.getProjectorSettings().squadFormat || '11s';
  },

  saveSquadFormat(format) {
    const current = this.getProjectorSettings();
    const updated = this.saveProjectorSettings({ ...current, squadFormat: format });
    if (hasWindow()) {
      try { window.dispatchEvent(new Event('squad-format-updated')); } catch {}
      try { broadcastBus.publish('PROJECTOR_SETTINGS_UPDATED', updated); } catch {}
    }
    return format;
  },

  getCardTheme() {
    if (!hasWindow()) return DEFAULT_CARD_THEME;
    const saved = JSON.parse(localStorage.getItem(KEYS.CARD_THEME) || 'null');
    return saved ? { ...DEFAULT_CARD_THEME, ...saved } : DEFAULT_CARD_THEME;
  },

  saveCardTheme() {
    // Read-only locked in Demo Mode
    return this.getCardTheme();
  },

  getGkCardTheme() {
    if (!hasWindow()) return DEFAULT_GK_CARD_THEME;
    const saved = JSON.parse(localStorage.getItem(KEYS.GK_CARD_THEME) || 'null');
    return saved ? { ...DEFAULT_GK_CARD_THEME, ...saved } : DEFAULT_GK_CARD_THEME;
  },

  saveGkCardTheme() {
    // Read-only locked in Demo Mode
    return this.getGkCardTheme();
  },

  getSettings() {
    if (!hasWindow()) return { soundEffects: true, autoTimer: false, timerDuration: 15, theme: 'broadcast' };
    const saved = JSON.parse(localStorage.getItem(KEYS.SETTINGS) || 'null');
    return saved || { soundEffects: true, autoTimer: false, timerDuration: 15, theme: 'broadcast' };
  },

  saveSettings() {
    return this.getSettings();
  },

  getAudioMuted() {
    if (!hasWindow()) return false;
    return localStorage.getItem(KEYS.AUDIO_MUTED) === 'true';
  },

  saveAudioMuted(muted) {
    if (!hasWindow()) return muted;
    localStorage.setItem(KEYS.AUDIO_MUTED, String(Boolean(muted)));
    return Boolean(muted);
  },

  getAuthUser() {
    return {
      id: 'demo-operator',
      name: 'Demo Operator',
      email: 'demo@totalsports.live',
      role: 'DEMO SANDBOX'
    };
  },

  saveAuthUser() {},
  logoutUser() {},
  clearAllData() {
    this.resetDemoSession();
  },
  resetAllData() {
    this.resetDemoSession();
  }
};
