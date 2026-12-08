'use client';
import React, { useState } from 'react';
import { sendMessage, isInLineApp } from '@/lib/liff';

interface LiffShareButtonProps {
  message: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

/**
 * Button component to send message to LINE chat
 * Only works inside LINE app (LIFF browser)
 * 
 * Example:
 * <LiffShareButton message="สวัสดี! ฉันใช้งาน KinderCare">
 *   แชร์ไปยัง LINE
 * </LiffShareButton>
 */
export default function LiffShareButton({
  message,
  children = '📤 ส่งไปยัง LINE',
  style = {},
  onSuccess,
  onError,
}: LiffShareButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isInClient = typeof window !== 'undefined' && isInLineApp();

  const handleShare = async () => {
    if (!isInClient) {
      const err = 'ต้องเปิดใน LINE app เท่านั้น';
      setError(err);
      onError?.(err);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const success = await sendMessage(message);
      if (success) {
        onSuccess?.();
      } else {
        const err = 'ไม่สามารถส่งข้อความได้';
        setError(err);
        onError?.(err);
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาด';
      setError(errMsg);
      onError?.(errMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!isInClient) {
    return null; // Hide button if not in LINE app
  }

  return (
    <div>
      <button
        onClick={handleShare}
        disabled={loading}
        style={{
          padding: '10px 20px',
          borderRadius: 12,
          border: 'none',
          cursor: loading ? 'default' : 'pointer',
          fontSize: 14,
          fontWeight: 600,
          background: loading ? '#94a3b8' : '#06C755',
          color: 'white',
          transition: 'all .2s',
          ...style,
        }}>
        {loading ? '⏳ กำลังส่ง...' : children}
      </button>
      {error && (
        <p style={{ color: '#ef4444', fontSize: 12, marginTop: 8 }}>
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}
