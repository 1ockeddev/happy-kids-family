'use client';
import { useState, useEffect } from 'react';
import { initializeLiff, isInLineApp, isLoggedIn, getProfile } from '@/lib/liff';

interface LiffProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
}

interface UseLiffReturn {
  isReady: boolean;
  isInClient: boolean;
  isLoggedIn: boolean;
  profile: LiffProfile | null;
  error: string | null;
}

/**
 * React Hook for LIFF integration
 * Usage:
 * 
 * const { isReady, isInClient, isLoggedIn, profile } = useLiff();
 * 
 * if (!isReady) return <div>Loading...</div>;
 * if (!isInClient) return <div>Please open in LINE app</div>;
 * if (!isLoggedIn) return <div>Please login</div>;
 * 
 * return <div>Hello {profile?.displayName}</div>;
 */
export function useLiff(): UseLiffReturn {
  const [isReady, setIsReady] = useState(false);
  const [isInClient, setIsInClient] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [profile, setProfile] = useState<LiffProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const success = await initializeLiff();
        
        if (!success) {
          setError('LIFF ID not configured');
          setIsReady(true);
          return;
        }

        setIsInClient(isInLineApp());
        setIsUserLoggedIn(isLoggedIn());

        if (isLoggedIn()) {
          const userProfile = await getProfile();
          if (userProfile) {
            setProfile(userProfile);
          }
        }

        setIsReady(true);
      } catch (err) {
        console.error('LIFF initialization error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsReady(true);
      }
    };

    init();
  }, []);

  return {
    isReady,
    isInClient,
    isLoggedIn: isUserLoggedIn,
    profile,
    error,
  };
}
