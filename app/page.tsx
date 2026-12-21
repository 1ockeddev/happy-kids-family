'use client';
import Link from 'next/link';
import { useLiffContext } from '@/components/LiffProvider';
import { login } from '@/lib/liff';

export default function HomePage() {
  const { isReady, isInClient, isLoggedIn, profile } = useLiffContext();

  // Loading state
  if (!isReady) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1A1A2E 0%, #2D2D4E 50%, #1A1A2E 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>🌻</div>
          <p style={{ fontSize: '18px' }}>กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  // Not in LINE app
  if (!isInClient) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1A1A2E 0%, #2D2D4E 50%, #1A1A2E 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ textAlign: 'center', maxWidth: '480px', width: '100%' }}>
          <div style={{ fontSize: '72px', marginBottom: '24px' }}>💬</div>
          <h1 style={{ color: 'white', fontSize: '28px', fontWeight: '700', fontFamily: 'Prompt, sans-serif', marginBottom: '12px' }}>
            KinderCare
          </h1>
          <p style={{ color: '#9CA3AF', marginBottom: '24px', fontSize: '16px' }}>
            โปรดเปิดใน LINE app เพื่อใช้งาน
          </p>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', marginBottom: '24px' }}>
            <p style={{ color: '#D1D5DB', fontSize: '14px', lineHeight: '1.6' }}>
              แอปพลิเคชันนี้ใช้งานผ่าน LINE เท่านั้น<br />
              กรุณาเปิดลิงก์ใน LINE app
            </p>
          </div>
          <Link href="/login" style={{
            display: 'inline-block', padding: '14px 28px', borderRadius: '12px',
            background: 'rgba(108, 92, 231, 0.2)', border: '1px solid rgba(108, 92, 231, 0.4)',
            color: '#A78BFA', textDecoration: 'none',
            fontWeight: '600', fontSize: '15px',
          }}>
            ⚙️ เข้าสู่ระบบแอดมิน
          </Link>
        </div>
      </div>
    );
  }

  // In LINE but not logged in
  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1A1A2E 0%, #2D2D4E 50%, #1A1A2E 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ textAlign: 'center', maxWidth: '480px', width: '100%' }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>🌻</div>
          <h1 style={{ color: 'white', fontSize: '32px', fontWeight: '700', fontFamily: 'Prompt, sans-serif', marginBottom: '8px' }}>
            KinderCare
          </h1>
          <p style={{ color: '#9CA3AF', marginBottom: '32px', fontSize: '16px' }}>
            ระบบจัดการโรงเรียนอนุบาล
          </p>
          <button onClick={() => login()} style={{
            width: '100%', maxWidth: '320px', padding: '16px 24px', borderRadius: '12px',
            background: '#06C755', color: 'white', border: 'none',
            fontWeight: '700', fontSize: '16px', cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(6,199,85,0.4)',
            fontFamily: 'Prompt, sans-serif',
          }}>
            💬 เข้าสู่ระบบด้วย LINE
          </button>
          <p style={{ color: '#6B7280', marginTop: '24px', fontSize: '13px' }}>
            สำหรับผู้ปกครองและครู
          </p>
        </div>
      </div>
    );
  }

  // Logged in - show main menu
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1A1A2E 0%, #2D2D4E 50%, #1A1A2E 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px', width: '100%' }}>
        {/* Profile Section */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: profile?.pictureUrl ? `url(${profile.pictureUrl})` : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            backgroundSize: 'cover', backgroundPosition: 'center',
            margin: '0 auto 16px',
            border: '4px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }} />
          <h2 style={{ color: 'white', fontSize: '24px', fontWeight: '700', marginBottom: '4px', fontFamily: 'Prompt, sans-serif' }}>
            สวัสดี {profile?.displayName}
          </h2>
          <p style={{ color: '#9CA3AF', fontSize: '14px' }}>ยินดีต้อนรับสู่ KinderCare</p>
        </div>

        {/* Menu Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Link href="/report" style={{
            display: 'block', padding: '18px 24px', borderRadius: '16px',
            background: '#E8754A', color: 'white', textDecoration: 'none',
            fontWeight: '700', fontSize: '16px', transition: 'all 0.2s',
            boxShadow: '0 4px 16px rgba(232,117,74,0.3)',
            fontFamily: 'Prompt, sans-serif',
          }}>
            📋 ดูรายงานรายวัน
          </Link>
          
          <Link href="/login" style={{
            display: 'block', padding: '18px 24px', borderRadius: '16px',
            background: 'rgba(108, 92, 231, 0.15)', border: '1px solid rgba(108, 92, 231, 0.4)',
            color: '#A78BFA', textDecoration: 'none',
            fontWeight: '600', fontSize: '15px',
            fontFamily: 'Prompt, sans-serif',
          }}>
            ⚙️ แผงควบคุมผู้ดูแล (Admin)
          </Link>
        </div>

        <p style={{ color: '#4B5563', marginTop: '32px', fontSize: '13px' }}>
          ระบบจัดการข้อมูลนักเรียน · การเข้าเรียน · รายงานรายวัน
        </p>
      </div>
    </div>
  );
}
