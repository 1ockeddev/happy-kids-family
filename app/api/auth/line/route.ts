import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * LINE Login Authentication Endpoint
 * 
 * This endpoint receives LINE userId from the frontend after LIFF authentication
 * and creates a session for the user.
 * 
 * You can verify the LINE access token with LINE API if needed:
 * https://api.line.me/oauth2/v2.1/verify?access_token={access_token}
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, displayName, pictureUrl, accessToken } = body;

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    // Optional: Verify LINE access token with LINE API
    if (accessToken) {
      try {
        const verifyRes = await fetch(
          `https://api.line.me/oauth2/v2.1/verify?access_token=${accessToken}`
        );
        const verifyData = await verifyRes.json();
        
        if (!verifyRes.ok || verifyData.client_id !== process.env.NEXT_PUBLIC_LIFF_ID?.split('-')[0]) {
          return NextResponse.json(
            { error: 'Invalid LINE access token' },
            { status: 401 }
          );
        }
      } catch (error) {
        console.error('LINE token verification failed:', error);
        return NextResponse.json(
          { error: 'Token verification failed' },
          { status: 401 }
        );
      }
    }

    // TODO: Check if user exists in database
    // const user = await db.query('SELECT * FROM users WHERE line_user_id = $1', [userId]);
    // if (!user) {
    //   return NextResponse.json({ error: 'User not found' }, { status: 404 });
    // }

    // Create session cookie
    const sessionData = {
      userId,
      displayName,
      pictureUrl,
      loginMethod: 'line',
      timestamp: Date.now(),
    };

    const cookieStore = await cookies();
    cookieStore.set('line-session', JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return NextResponse.json({
      success: true,
      user: {
        userId,
        displayName,
        pictureUrl,
      },
    });
  } catch (error) {
    console.error('LINE login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Logout endpoint for LINE users
 */
export async function DELETE() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete('line-session');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('LINE logout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
