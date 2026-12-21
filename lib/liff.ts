import liff from '@line/liff';

export const liffId = process.env.NEXT_PUBLIC_LIFF_ID || '';

/**
 * Initialize LIFF SDK (Optional - won't block app if not configured)
 * Call this once when your app starts
 */
export async function initializeLiff(): Promise<boolean> {
  try {
    // If no LIFF ID, skip initialization (allow normal web usage)
    if (!liffId) {
      console.info('ℹ️ LIFF not configured - running in standard web mode');
      return false;
    }

    await liff.init({ liffId });
    console.log('✅ LIFF initialized successfully');
    return true;
  } catch (error) {
    console.warn('⚠️ LIFF initialization failed - falling back to standard web mode:', error);
    return false;
  }
}

/**
 * Check if running inside LINE app
 */
export function isInLineApp(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return liff.isInClient();
  } catch {
    return false;
  }
}

/**
 * Check if user is logged in via LINE
 */
export function isLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return liff.isLoggedIn();
  } catch {
    return false;
  }
}

/**
 * Get LINE user profile
 */
export async function getProfile() {
  try {
    if (!liff.isLoggedIn()) return null;
    return await liff.getProfile();
  } catch (error) {
    console.error('Failed to get profile:', error);
    return null;
  }
}

/**
 * Login with LINE
 */
export function login() {
  liff.login();
}

/**
 * Logout from LINE
 */
export function logout() {
  liff.logout();
}

/**
 * Close LIFF window
 */
export function closeLiff() {
  liff.closeWindow();
}

/**
 * Send message to LINE chat
 */
export async function sendMessage(text: string) {
  try {
    if (!liff.isInClient()) {
      throw new Error('Not in LINE app');
    }
    await liff.sendMessages([
      {
        type: 'text',
        text,
      },
    ]);
    return true;
  } catch (error) {
    console.error('Failed to send message:', error);
    return false;
  }
}

/**
 * Get access token for API calls
 */
export function getAccessToken(): string | null {
  try {
    return liff.getAccessToken();
  } catch {
    return null;
  }
}

/**
 * Open external URL in browser
 */
export function openExternalUrl(url: string) {
  liff.openWindow({
    url,
    external: true,
  });
}
