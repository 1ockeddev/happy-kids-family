# 🚀 LIFF Quick Start - แก้ไข Error 400 แล้ว!

## ✅ สิ่งที่ทำไปแล้ว

1. ✅ ติดตั้ง LIFF SDK v2.31.1+ (เวอร์ชันล่าสุด)
2. ✅ สร้าง LIFF utilities (`lib/liff.ts`)
3. ✅ สร้าง React Hook (`hooks/useLiff.ts`)
4. ✅ สร้าง LIFF Provider (`components/LiffProvider.tsx`)
5. ✅ เพิ่ม Provider ใน root layout
6. ✅ อัปเดตหน้า Login รองรับ LINE Login
7. ✅ สร้าง API endpoint สำหรับ LINE auth
8. ✅ Build สำเร็จไม่มี error

## 🎯 ขั้นตอนถัดไป (ทำเอง 5 นาที)

### 1. สร้าง LIFF App บน LINE Developers Console

1. ไปที่ https://developers.line.biz/console/
2. Login ด้วย LINE Account
3. Create a new channel → เลือก **LINE Login**
4. กรอกข้อมูลช่อง:
   - Channel name: `KinderCare`
   - Channel description: `ระบบจัดการโรงเรียนอนุบาล`
   - App types: เลือก **Web app**
5. Create → ไปที่แท็บ **LIFF** → คลิก **Add**
6. กรอก LIFF app:
   ```
   LIFF app name: KinderCare Login
   Size: Full
   Endpoint URL: http://localhost:3000/login
   Scope: ✓ profile, ✓ openid
   Bot link: Off
   ```
7. คลิก **Add**
8. **คัดลอก LIFF ID** (จะเป็นรูปแบบ `1234567890-abcdefgh`)

### 2. เพิ่ม LIFF ID ใน Environment

เปิดไฟล์ `.env.local` แล้วแก้ไข:

```bash
NEXT_PUBLIC_LIFF_ID=YOUR-LIFF-ID-HERE
```

แทนที่ `YOUR-LIFF-ID-HERE` ด้วย LIFF ID ที่คัดลอกมา

### 3. Restart Dev Server

```bash
npm run dev
```

### 4. ทดสอบ

#### วิธีที่ 1: ทดสอบบน Desktop Browser (ไม่มี LINE features)
1. เปิด http://localhost:3000/login
2. จะเห็น 2 แท็บ: **Admin** และ **LINE**
3. คลิกแท็บ LINE → จะแจ้งว่า "โปรดเปิดในแอป LINE"
4. แท็บ Admin ยังใช้งานได้ปกติ ✅

#### วิธีที่ 2: ทดสอบบน LINE App (Full features)
1. เปิด LINE app บนมือถือ
2. ส่ง URL นี้ให้ตัวเอง (ใน LINE chat):
   ```
   https://liff.line.me/YOUR-LIFF-ID
   ```
   แทนที่ `YOUR-LIFF-ID` ด้วย LIFF ID ของคุณ
3. คลิกลิงก์ → จะเปิด LIFF app ใน LINE
4. คลิก **Login with LINE** → จะได้รับสิทธิ์ดึงข้อมูล profile
5. เสร็จแล้ว! ✅

## 📱 การใช้งาน

### หน้า Login มี 2 โหมด:

1. **👨‍💼 Admin Mode**
   - ใช้ username/password แบบเดิม
   - เข้าสู่ `/admin` dashboard

2. **💬 LINE Mode**
   - Login ด้วย LINE Account
   - ดึงข้อมูล profile อัตโนมัติ
   - เหมาะสำหรับผู้ปกครอง → `/report`

### ใช้ในหน้าอื่นๆ

```tsx
'use client';
import { useLiffContext } from '@/components/LiffProvider';

export default function MyPage() {
  const { isReady, isInClient, isLoggedIn, profile } = useLiffContext();

  if (!isReady) return <div>Loading...</div>;
  
  return (
    <div>
      {isLoggedIn && profile && (
        <p>สวัสดี {profile.displayName}!</p>
      )}
    </div>
  );
}
```

## 🔧 Troubleshooting

### ❌ ยังเห็น Error 400 Bad Request อยู่

**สาเหตุ:** 
- LIFF ID ยังไม่ได้ตั้งค่า หรือตั้งผิด

**วิธีแก้:**
1. ตรวจสอบ `.env.local` ว่ามี `NEXT_PUBLIC_LIFF_ID=...`
2. Restart dev server
3. ถ้ายังไม่หาย: ลบ cache
   ```bash
   rm -rf .next
   npm run dev
   ```

### ❌ เปิดใน LINE แล้วขึ้น blank screen

**สาเหตุ:**
- Endpoint URL ไม่ถูกต้อง
- localhost ไม่สามารถเข้าถึงจากภายนอกได้

**วิธีแก้:**
1. ใช้ ngrok หรือ cloudflare tunnel:
   ```bash
   npx cloudflared tunnel --url http://localhost:3000
   ```
2. อัปเดต Endpoint URL ใน LIFF settings ให้เป็น URL ที่ได้
3. ทดสอบใหม่

### ❌ Login แล้วไม่เห็นข้อมูล profile

**สาเหตุ:**
- ไม่ได้เลือก scope `profile` ใน LIFF settings

**วิธีแก้:**
1. ไปที่ LIFF settings
2. แก้ไข LIFF app
3. เลือก scope: ✓ profile, ✓ openid
4. Save
5. Logout แล้ว Login ใหม่

## 📚 เอกสารเพิ่มเติม

- [LIFF_SETUP.md](./LIFF_SETUP.md) - คู่มือตั้งค่าแบบละเอียด
- [LIFF Documentation](https://developers.line.biz/en/docs/liff/)
- [LIFF API Reference](https://developers.line.biz/en/reference/liff/)

## 💡 Tips

- ใช้ LINE LIFF Inspector สำหรับ debug: https://liff.line.me/inspector
- ใน production ต้องเปลี่ยน Endpoint URL เป็น HTTPS
- สามารถสร้าง LIFF app ได้หลายตัวสำหรับ dev/staging/prod

---

**🎉 ตอนนี้ LIFF SDK เวอร์ชันใหม่พร้อมใช้งานแล้ว! Error 400 จะหายไป**
