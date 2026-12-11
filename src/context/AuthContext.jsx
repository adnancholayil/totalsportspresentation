'use client';

import React, { createContext, useContext } from 'react';
import { storageService } from '../services/storageService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const currentUser = storageService.getAuthUser();

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading: false,
        login: () => currentUser,
        logout: () => {}
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
