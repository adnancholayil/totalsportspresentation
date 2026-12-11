'use client';

import React, { useState } from 'react';
import { useTournament } from '../../context/TournamentContext';
import { storageService } from '../../services/storageService';
import { formatCurrency } from '../../utils/currency';
import { SPLLogo } from '../../components/common/SPLLogo';
import { useNavigate } from '../routerCompat';
import {
  Lock,
  RotateCcw,
  Tv,
  Gavel,
  Palette,
  CheckCircle2,
  Users,
  UserCheck
} from 'lucide-react';

export const Settings = () => {
  const { tournament, teams, players, refreshData } = useTournament();
  const navigate = useNavigate();
  const [resetToast, setResetToast] = useState(false);

  const handleResetDemo = () => {
    storageService.resetDemoSession();
    refreshData();
    setResetToast(true);
    setTimeout(() => setResetToast(false), 3000);
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 max-w-[1200px] mx-auto min-h-full overflow-y-auto pb-28 sm:pb-12 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--spl-blue-light)',
              letterSpacing: '0.25em',
              marginBottom: 8,
              textTransform: 'uppercase'
            }}
          >
            DEMO CONFIGURATION &amp; STUDIO
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-broadcast)',
              fontSize: 'clamp(28px, 4vw, 48px)',
              color: '#fff',
              lineHeight: 0.95,
              textTransform: 'uppercase'
            }}
          >
            Sandbox Settings
          </h1>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/10 border border-amber-400/25 text-xs font-semibold text-amber-300">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>Editing &amp; Deleting Locked in Demo Mode</span>
        </div>
      </div>

      {resetToast && (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-sm font-medium flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Demo session reset! All 2 clubs, budgets, and players are ready for bidding again.</span>
        </div>
      )}

      {/* Read-Only Event Summary */}
      <div className="rounded-xl bg-[var(--spl-panel)] border border-[var(--border-subtle)] p-6 space-y-5">
        <div className="flex items-center gap-4">
          <SPLLogo size={44} />
          <div>
            <h2 className="text-lg font-bold text-white uppercase tracking-wide">
              {tournament?.name || 'TOTAL SPORTS DEMO 2026'}
            </h2>
            <p className="text-xs text-slate-400">
              {tournament?.sport || 'Football'} • {tournament?.location || 'Super Arena (Sandbox)'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="rounded-lg bg-[var(--spl-elevated)] border border-[var(--border-subtle)] p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Clubs &amp; Managers</div>
            <div className="text-xl font-bold text-white flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-400" />
              <span>{teams.length} Clubs</span>
            </div>
          </div>
          <div className="rounded-lg bg-[var(--spl-elevated)] border border-[var(--border-subtle)] p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Player Pool</div>
            <div className="text-xl font-bold text-white flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>{players.length} Players</span>
            </div>
          </div>
          <div className="rounded-lg bg-[var(--spl-elevated)] border border-[var(--border-subtle)] p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Club Budget</div>
            <div className="text-xl font-bold text-amber-300">
              {formatCurrency(tournament?.defaultBudget || 5000, tournament?.currency)}
            </div>
          </div>
          <div className="rounded-lg bg-[var(--spl-elevated)] border border-[var(--border-subtle)] p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Min Increment</div>
            <div className="text-xl font-bold text-white">
              {formatCurrency(tournament?.minIncrement || 100, tournament?.currency)}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Demo Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[var(--spl-panel)] border border-[var(--border-subtle)] p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Replay Demo Auction</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Restore both clubs back to full starting budget and set all pre-created showcase
              players back to UPCOMING so you can run the live auction again.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetDemo}
            className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0F172A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Auction</span>
          </button>
        </div>

        <div className="rounded-xl bg-[var(--spl-panel)] border border-[var(--border-subtle)] p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Explore Card Studio &amp; Projector</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Jump directly to Live Auction control, inspect Card Studio themes, or open the
              synchronized second-screen stage projector.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('/demo/auction')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Gavel className="w-3.5 h-3.5" />
              <span>Live Auction</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/demo/card-customization')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Card Studio</span>
            </button>
            <button
              type="button"
              onClick={() => window.open(`${window.location.origin}/demo/projector`, '_blank', 'width=1280,height=720,toolbar=no')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--spl-orange)] hover:brightness-110 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Tv className="w-3.5 h-3.5" />
              <span>Projector</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
