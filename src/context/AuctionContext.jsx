'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { auctionService } from '../services/auctionService';
import { storageService } from '../services/storageService';
import { broadcastBus } from '../utils/broadcastChannel';
import { useTournament } from './TournamentContext';

const AuctionContext = createContext(null);

export const AuctionProvider = ({ children }) => {
  const { refreshData } = useTournament();
  const [auctionState, setAuctionState] = useState(() => auctionService.getState());
  const updateTimerRef = useRef(null);

  useEffect(() => {
    const handleUpdate = () => {
      if (updateTimerRef.current) return;
      updateTimerRef.current = requestAnimationFrame(() => {
        updateTimerRef.current = null;
        setAuctionState(auctionService.getState());
        refreshData();
      });
    };
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('auction-state-updated', handleUpdate);

    // Listen for cross-tab broadcast state changes
    const unsubscribe = broadcastBus.subscribe((msg) => {
      if (msg?.type === 'AUCTION_STATE_UPDATED' || msg?.type === 'TRANSFERS_RESET' || msg?.type === 'AUCTION_HISTORY_UPDATED') {
        handleUpdate();
      }
    });

    return () => {
      if (updateTimerRef.current) cancelAnimationFrame(updateTimerRef.current);
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('auction-state-updated', handleUpdate);
      unsubscribe();
    };
  }, [refreshData]);

  const selectPlayer = useCallback((playerId) => {
    const newState = auctionService.selectPlayer(playerId);
    setAuctionState(newState);
    refreshData();
  }, [refreshData]);

  const startBidding = useCallback(() => {
    const newState = auctionService.startBidding();
    setAuctionState(newState);
  }, []);

  const placeBid = useCallback((teamId, amount) => {
    const newState = auctionService.placeBid(teamId, amount);
    setAuctionState(newState);
  }, []);

  const markSold = useCallback(() => {
    const result = auctionService.markSold();
    setAuctionState(result.state);
    refreshData();
    return result;
  }, [refreshData]);

  const triggerSigning = useCallback(() => {
    const newState = auctionService.triggerSigning();
    setAuctionState(newState);
  }, []);

  const markUnsold = useCallback(() => {
    const result = auctionService.markUnsold();
    setAuctionState(result.state);
    refreshData();
    return result;
  }, [refreshData]);

  const revertLastAuction = useCallback(() => {
    const newState = auctionService.revertLastAuction();
    setAuctionState(newState);
    refreshData();
  }, [refreshData]);

  const undoLastBid = useCallback(() => {
    const newState = auctionService.undoLastBid();
    setAuctionState(newState);
  }, []);

  const nextStage = useCallback(() => {
    const { stage } = auctionState;
    if (stage === 'INTRO') {
      startBidding();
    } else if (stage === 'SOLD') {
      triggerSigning();
    } else if (stage === 'SIGNING' || stage === 'UNSOLD') {
      const allPlayers = storageService.getPlayers();
      const next = allPlayers.find(p => !p.status || p.status === 'UPCOMING');
      if (next) {
        selectPlayer(next.id);
      }
    }
  }, [auctionState, startBidding, triggerSigning, selectPlayer]);

  const contextValue = useMemo(() => ({
    auctionState,
    selectPlayer,
    startBidding,
    placeBid,
    markSold,
    triggerSigning,
    markUnsold,
    revertLastAuction,
    undoLastBid,
    nextStage
  }), [auctionState, selectPlayer, startBidding, placeBid, markSold, triggerSigning, markUnsold, revertLastAuction, undoLastBid, nextStage]);

  return (
    <AuctionContext.Provider value={contextValue}>
      {children}
    </AuctionContext.Provider>
  );
};

export const useAuction = () => useContext(AuctionContext);
