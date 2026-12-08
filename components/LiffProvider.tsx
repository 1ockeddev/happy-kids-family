'use client';
import React, { createContext, useContext, ReactNode } from 'react';
import { useLiff } from '@/hooks/useLiff';

interface LiffProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
}

interface LiffContextValue {
  isReady: boolean;
  isInClient: boolean;
  isLoggedIn: boolean;
  profile: LiffProfile | null;
  error: string | null;
}

const LiffContext = createContext<LiffContextValue | undefined>(undefined);

export function LiffProvider({ children }: { children: ReactNode }) {
  const liffState = useLiff();

  return (
    <LiffContext.Provider value={liffState}>
      {children}
    </LiffContext.Provider>
  );
}

/**
 * Hook to access LIFF context
 * Must be used inside LiffProvider
 */
export function useLiffContext() {
  const context = useContext(LiffContext);
  if (context === undefined) {
    throw new Error('useLiffContext must be used within LiffProvider');
  }
  return context;
}
