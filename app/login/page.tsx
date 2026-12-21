'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLiffContext } from '@/components/LiffProvider';
import { login } from '@/lib/liff';

function LoginForm() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const from         = searchParams.get('from') ?? '/admin';
  
  const { isReady, isInClient, isLoggedIn: liffLoggedIn, profile, error: liffError } = useLiffContext();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loginMode, setLoginMode] = useState<'admin' | 'line'>('admin');

  // Check if LIFF is available
  const liffAvailable = isReady && !liffError;

  // Auto-login if already authenticated via LINE
  useEffect(() => {
    if (isReady && liffLoggedIn && profile) {
      // ตรงนี้สามารถส่ง LINE userId ไปยัง backend เพื่อ authenticate
      // เช่น fetch('/api/auth/line', { method: 'POST', body: JSON.stringify({ userId: profile.userId }) })
      console.log('LINE Profile:', profile);
    }
  }, [isReady, liffLoggedIn, profile]);

  const handleAdminLogin = async () => {
    if (!username || !password) { setError('กรุณากรอกข้อมูลให้ครบ'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? 'เกิดข้อผิดพลาด'); return; }
      router.push(from);
      router.refresh();
    } catch {
      setError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setLoading(false);
    }
  };

  const handleLineLogin = () => {
    login();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1A1A2E 0%, #16213e 50%, #0f3460 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, fontFamily: 'Sarabun, Prompt, sans-serif',
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: 'linear-gradient(135deg, #E8754A, #d6623a)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36, marginBottom: 16,
            boxShadow: '0 8px 32px rgba(232,117,74,0.35)',
          }}>
            🌻
          </div>
          <h1 style={{ color: 'white', fontSize: 26, fontWeight: 800, margin: 0, fontFamily: 'Prompt, sans-serif', letterSpacing: -0.5 }}>
            KinderCare
          </h1>
          <p style={{ color: '#6B7280', fontSize: 13, marginTop: 6 }}>เข้าสู่ระบบ</p>
        </div>

        {/* Login Mode Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button
            onClick={() => setLoginMode('admin')}
            style={{
              flex: 1, padding: '10px', borderRadius: 12, border: 'none',
              cursor: 'pointer', fontSize: 14, fontWeight: 700,
              background: loginMode === 'admin' ? 'rgba(232,117,74,0.2)' : 'rgba(255,255,255,0.05)',
              color: loginMode === 'admin' ? '#E8754A' : '#9CA3AF',
              transition: 'all .2s',
            }}>
            ⚙️ Admin
          </button>
          {liffAvailable && (
            <button
              onClick={() => setLoginMode('line')}
              style={{
                flex: 1, padding: '10px', borderRadius: 12, border: 'none',
                cursor: 'pointer', fontSize: 14, fontWeight: 700,
                background: loginMode === 'line' ? 'rgba(6,199,85,0.2)' : 'rgba(255,255,255,0.05)',
                color: loginMode === 'line' ? '#06C755' : '#9CA3AF',
                transition: 'all .2s',
              }}>
              💬 LINE
            </button>
          )}
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 20, padding: '32px 28px',
          backdropFilter: 'blur(12px)',
        }}>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(232,92,92,0.15)', border: '1px solid rgba(232,92,92,0.3)',
              borderRadius: 10, padding: '10px 14px', marginBottom: 20,
              color: '#fca5a5', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8,
            }}>
              ⚠️ {error}
            </div>
          )}

          {loginMode === 'admin' ? (
            <>
              {/* Username */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                  ชื่อผู้ใช้
                </label>
                <input
                  type="text" value={username} onChange={e => setUsername(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdminLogin()}
                  placeholder="username"
                  autoComplete="username"
                  style={{
                    width: '100%', padding: '12px 16px', borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.06)', color: 'white',
                    fontSize: 15, outline: 'none', fontFamily: 'inherit',
                    transition: 'border-color .15s',
                    boxSizing: 'border-box',
                  }}
                  onFocus={e => e.target.style.borderColor = '#E8754A'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              {/* Password */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                  รหัสผ่าน
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPass ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAdminLogin()}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    style={{
                      width: '100%', padding: '12px 44px 12px 16px', borderRadius: 12,
                      border: '1px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.06)', color: 'white',
                      fontSize: 15, outline: 'none', fontFamily: 'inherit',
                      transition: 'border-color .15s',
                      boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = '#E8754A'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                  <button
                    type="button" onClick={() => setShowPass(v => !v)}
                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', fontSize: 16, padding: 4 }}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                onClick={handleAdminLogin} disabled={loading}
                style={{
                  width: '100%', padding: '13px', borderRadius: 12, border: 'none',
                  cursor: loading ? 'default' : 'pointer', fontSize: 15, fontWeight: 700,
                  fontFamily: 'inherit', transition: 'all .15s',
                  background: loading ? '#6B7280' : 'linear-gradient(135deg, #E8754A, #d6623a)',
                  color: 'white',
                  boxShadow: loading ? 'none' : '0 4px 16px rgba(232,117,74,0.4)',
                }}>
                {loading ? '⏳ กำลังเข้าสู่ระบบ...' : '🔐 เข้าสู่ระบบ'}
              </button>
            </>
          ) : (
            <div style={{ textAlign: 'center' }}>
              {!isReady ? (
                <div style={{ padding: '20px', color: '#9CA3AF' }}>
                  ⏳ กำลังโหลด LINE...
                </div>
              ) : !isInClient ? (
                <div style={{ padding: '20px' }}>
                  <p style={{ color: '#9CA3AF', fontSize: 14, marginBottom: 16 }}>
                    โปรดเปิดในแอป LINE เพื่อเข้าสู่ระบบ
                  </p>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
                </div>
              ) : !liffLoggedIn ? (
                <>
                  <div style={{ fontSize: 48, marginBottom: 20 }}>💬</div>
                  <p style={{ color: '#9CA3AF', fontSize: 14, marginBottom: 20 }}>
                    เข้าสู่ระบบด้วย LINE Account ของคุณ
                  </p>
                  <button
                    onClick={handleLineLogin}
                    style={{
                      width: '100%', padding: '13px', borderRadius: 12, border: 'none',
                      cursor: 'pointer', fontSize: 15, fontWeight: 700,
                      fontFamily: 'inherit', transition: 'all .15s',
                      background: '#06C755',
                      color: 'white',
                      boxShadow: '0 4px 16px rgba(6,199,85,0.4)',
                    }}>
                    💬 Login with LINE
                  </button>
                </>
              ) : (
                <div style={{ padding: '20px' }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: '50%',
                    background: profile?.pictureUrl ? `url(${profile.pictureUrl})` : '#6366f1',
                    backgroundSize: 'cover',
                    margin: '0 auto 16px',
                    border: '3px solid rgba(255,255,255,0.2)',
                  }} />
                  <p style={{ color: 'white', fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                    {profile?.displayName}
                  </p>
                  <p style={{ color: '#06C755', fontSize: 13, marginBottom: 20 }}>
                    ✅ เข้าสู่ระบบแล้ว
                  </p>
                  <button
                    onClick={() => router.push('/report')}
                    style={{
                      width: '100%', padding: '13px', borderRadius: 12, border: 'none',
                      cursor: 'pointer', fontSize: 15, fontWeight: 700,
                      fontFamily: 'inherit',
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      color: 'white',
                    }}>
                    📋 ไปยังรายงาน
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <p style={{ textAlign: 'center', color: '#374151', fontSize: 12, marginTop: 20 }}>
          สำหรับผู้ดูแลระบบและผู้ปกครอง ·{' '}
          <a href="/" style={{ color: '#6366f1', textDecoration: 'none' }}>หน้าแรก →</a>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
