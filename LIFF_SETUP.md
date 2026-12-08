# LINE LIFF Setup Guide

## ขั้นตอนการตั้งค่า LINE LIFF

### 1. สร้าง LINE Developers Account

1. ไปที่ https://developers.line.biz/console/
2. Login ด้วย LINE Account
3. สร้าง Provider ใหม่ (ถ้ายังไม่มี)

### 2. สร้าง LINE Login Channel

1. คลิก **Create a new channel**
2. เลือก **LINE Login**
3. กรอกข้อมูล:
   - Channel name: `KinderCare`
   - Channel description: `ระบบจัดการโรงเรียนอนุบาล`
   - App types: เลือก **Web app**
4. คลิก **Create**

### 3. ตั้งค่า LIFF App

1. ในหน้า Channel ไปที่แท็บ **LIFF**
2. คลิก **Add**
3. กรอกข้อมูล:
   - LIFF app name: `KinderCare Login`
   - Size: **Full** (แนะนำ)
   - Endpoint URL: 
     - Development: `http://localhost:3000/login`
     - Production: `https://your-domain.com/login`
   - Scope: เลือก
     - ✅ `profile` (ต้องการข้อมูล profile)
     - ✅ `openid` (ต้องการ ID token)
   - Bot link feature: **Off** (ถ้าไม่มี Messaging API)
4. คลิก **Add**
5. **คัดลอก LIFF ID** ที่ได้ (จะเป็นรูปแบบ `1234567890-abcdefgh`)

### 4. ตั้งค่า Environment Variables

เปิดไฟล์ `.env.local` และเพิ่ม:

```bash
NEXT_PUBLIC_LIFF_ID=your-liff-id-here
```

แทนที่ `your-liff-id-here` ด้วย LIFF ID ที่คัดลอกมา

### 5. ทดสอบ

#### ทดสอบบน localhost (Dev Mode)
1. รัน development server:
   ```bash
   npm run dev
   ```
2. เปิด LINE app บนมือถือ
3. ส่ง URL นี้ให้ตัวเอง (ใน LINE chat หรือ Note):
   ```
   https://liff.line.me/YOUR-LIFF-ID
   ```
   แทนที่ `YOUR-LIFF-ID` ด้วย LIFF ID ของคุณ
4. คลิกลิงก์เพื่อเปิด LIFF app

#### ทดสอบบน Production
1. Deploy แอปของคุณ (Vercel, AWS, etc.)
2. อัปเดต **Endpoint URL** ใน LIFF settings ให้เป็น production URL
3. ทดสอบเหมือนข้างบน

### 6. Features ที่ใช้ได้

#### ✅ แอปใช้ได้แล้ว
- ✅ Login ด้วย LINE Account
- ✅ ดึงข้อมูล Profile (ชื่อ, รูปโปรไฟล์)
- ✅ ตรวจสอบว่าเปิดใน LINE app หรือไม่
- ✅ Dual login mode (Admin + LINE)

#### 🚀 Features เพิ่มเติมที่สามารถทำได้
- 📤 ส่งข้อความกลับไปยัง LINE chat
- 🔗 เปิดลิงก์ภายนอก
- 🔔 รับ notification ผ่าน Messaging API
- 👥 แชร์ข้อมูลไปยังเพื่อน/กลุ่ม

### 7. การใช้งานใน Code

#### ใช้ใน Component
```tsx
'use client';
import { useLiffContext } from '@/components/LiffProvider';
import { login, logout, sendMessage } from '@/lib/liff';

export default function MyComponent() {
  const { isReady, isInClient, isLoggedIn, profile } = useLiffContext();

  if (!isReady) return <div>Loading...</div>;
  
  if (!isInClient) {
    return <div>Please open in LINE app</div>;
  }

  if (!isLoggedIn) {
    return <button onClick={login}>Login with LINE</button>;
  }

  return (
    <div>
      <h1>Hello {profile?.displayName}</h1>
      <button onClick={() => sendMessage('สวัสดี!')}>
        ส่งข้อความ
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

#### ใช้ Function โดยตรง
```tsx
import { 
  initializeLiff,
  isInLineApp, 
  isLoggedIn,
  getProfile,
  login,
  logout,
  sendMessage,
  closeLiff,
  openExternalUrl,
  getAccessToken
} from '@/lib/liff';

// Initialize
await initializeLiff();

// Check status
if (isInLineApp() && isLoggedIn()) {
  const profile = await getProfile();
  console.log(profile);
}

// Send message
await sendMessage('Hello from LIFF!');

// Close LIFF window
closeLiff();
```

### 8. Troubleshooting

#### Error: "LIFF ID not configured"
- ตรวจสอบว่าได้เพิ่ม `NEXT_PUBLIC_LIFF_ID` ใน `.env.local` แล้ว
- Restart dev server

#### Error: "400 Bad Request - This version of the LIFF SDK is no longer available"
- ✅ **แก้ไขแล้ว!** ใช้ LIFF SDK v2.31.1 หรือใหม่กว่า
- ตรวจสอบ version ใน `package.json`

#### ไม่สามารถเปิด LIFF บน localhost
- ใช้ LINE LIFF Dev Mode
- หรือใช้ ngrok/cloudflare tunnel เพื่อให้ localhost เข้าถึงได้จากภายนอก

#### Login แล้วแต่ไม่มีข้อมูล profile
- ตรวจสอบว่าได้เลือก scope `profile` ใน LIFF settings
- ลอง logout แล้ว login ใหม่

### 9. Security Checklist

- ✅ ใช้ HTTPS ใน production
- ✅ Verify LINE access token ที่ backend
- ✅ เก็บ session ใน HTTP-only cookies
- ✅ ตั้ง `sameSite: 'lax'` ใน cookie options
- ✅ ตรวจสอบ userId กับ database ก่อน authenticate

### 10. Resources

- 📚 [LIFF Documentation](https://developers.line.biz/en/docs/liff/overview/)
- 🔧 [LIFF API Reference](https://developers.line.biz/en/reference/liff/)
- 💬 [LINE Developers Community](https://www.line-community.me/)
- 🎨 [LIFF Inspector](https://liff.line.me/inspector) - สำหรับ debug

---

## Next Steps

1. ✅ Install LIFF SDK (`npm install @line/liff`)
2. ✅ Create LIFF integration files
3. ⬜ ไปที่ LINE Developers Console และสร้าง LIFF app
4. ⬜ เพิ่ม LIFF ID ใน `.env.local`
5. ⬜ ทดสอบ login ผ่าน LINE app
6. ⬜ เชื่อมต่อกับ database เพื่อจัดการ users

**Happy Coding! 🌻**
