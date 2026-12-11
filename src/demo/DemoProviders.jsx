'use client';

import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import { TournamentProvider } from '../context/TournamentContext';
import { AuctionProvider } from '../context/AuctionContext';

export const DemoProviders = ({ children }) => {
  return (
    <AuthProvider>
      <TournamentProvider>
        <AuctionProvider>{children}</AuctionProvider>
      </TournamentProvider>
    </AuthProvider>
  );
};
