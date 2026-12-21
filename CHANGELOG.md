# Changelog

## [Unreleased] - 2025-01-XX

### Added ✨
- **LINE LIFF Integration** (Mandatory for parent pages)
  - เพิ่มการ login ด้วย LINE Account
  - รองรับ LIFF SDK v2.32.1+
  - สามารถดึงข้อมูล profile จาก LINE
  - ส่งข้อความกลับไปยัง LINE chat
  - Component: `LiffProvider`, `LiffShareButton`
  - Hooks: `useLiff`, `useLiffContext`
  - API: `/api/auth/line`

### Changed 🔧
- **หน้าแรก (`/`)** - ✅ ต้อง login ผ่าน LINE LIFF เท่านั้น
  - แสดง profile ผู้ใช้จาก LINE
  - ตรวจสอบว่าเปิดใน LINE app หรือไม่
  - ให้ login ก่อนเข้าใช้งาน
- **หน้า Report (`/report`)** - ✅ ต้อง login ผ่าน LINE LIFF เท่านั้น
  - สำหรับผู้ปกครองดูรายงานบุตรหลาน
  - เข้าได้เฉพาะผ่าน LINE app
- **Login Page (`/login`)** - รองรับ 2 โหมด: Admin และ LINE
  - Admin: username/password → `/admin`
  - LINE: สำหรับผู้ปกครอง → `/` และ `/report`
- **LIFF เป็น Optional** - สำหรับ dev mode เท่านั้น
- แก้ไข Error 400 Bad Request จาก LIFF SDK เวอร์ชันเก่า

### Fixed 🐛
- แก้ปัญหา "This version of the LIFF SDK is no longer available outside the LIFF browser"
- เว็บสามารถเปิดได้ปกติแม้ไม่มี LIFF configuration (dev mode)
- Graceful fallback สำหรับทุก LIFF functions

### Technical Details 🔨
- Updated `@line/liff` to v2.32.1
- LIFF initialization ไม่บล็อกการทำงานของแอป
- Graceful fallback เมื่อ LIFF ไม่ available
- Error handling ที่ดีขึ้นสำหรับ LIFF functions
- Protected routes with LIFF authentication

### Documentation 📚
- เพิ่ม `LIFF_SETUP.md` - คู่มือการตั้งค่า LIFF แบบละเอียด
- เพิ่ม `LIFF_QUICKSTART.md` - Quick start guide (5 นาที)
- อัปเดต `README.md` พร้อมข้อมูล LIFF integration

---

## 🔐 Access Control

| หน้า | ต้อง LINE LIFF | ต้อง Admin Login | หมายเหตุ |
|------|----------------|------------------|----------|
| `/` | ✅ Yes | ❌ No | หน้าแรกสำหรับผู้ปกครอง |
| `/report` | ✅ Yes | ❌ No | รายงานรายวัน |
| `/login` | ⚠️ Optional | ⚠️ Optional | Login 2 แบบ |
| `/admin/*` | ❌ No | ✅ Yes | Dashboard ผู้ดูแล |

---

## วิธีใช้งาน

### 🎯 Production Mode (แนะนำ)
1. **ตั้งค่า LIFF ID** ใน `.env.local`:
   ```bash
   NEXT_PUBLIC_LIFF_ID=your-liff-id-here
   ```
2. **สำหรับผู้ปกครอง**:
   - เปิดผ่าน LINE: `https://liff.line.me/YOUR-LIFF-ID`
   - Login ด้วย LINE Account
   - ✅ เข้าใช้งานได้ทั้ง `/` และ `/report`

3. **สำหรับ Admin**:
   - เปิด `https://your-domain.com/login`
   - Login ด้วย username/password
   - ✅ เข้าใช้งาน `/admin/*` ได้

### 🔧 Development Mode
1. **Comment out LIFF ID** ใน `.env.local`:
   ```bash
   # NEXT_PUBLIC_LIFF_ID=your-liff-id-here
   ```
2. เปิด `http://localhost:3000/login`
3. ใช้ Admin login (username/password)
4. ✅ เข้าใช้งาน `/admin/*` ได้

⚠️ **หมายเหตุ**: ใน dev mode หน้า `/` และ `/report` จะแจ้งให้เปิดใน LINE app

---

## 📱 User Flows

### Flow 1: ผู้ปกครอง (Parents)
```
LINE app → LIFF URL → Login with LINE → Homepage (/) → Report (/report)
```

### Flow 2: Admin/ครู
```
Browser → /login → Username/Password → Admin Dashboard (/admin/*)
```

### Flow 3: Hybrid (ทั้งสองแบบ)
```
LINE: สำหรับดูรายงาน
Admin Login: สำหรับจัดการระบบ
```

---

## 🚀 Deployment Checklist

- [ ] ตั้งค่า `NEXT_PUBLIC_LIFF_ID` ใน production environment
- [ ] Update LIFF Endpoint URL ใน LINE Developers Console
- [ ] ทดสอบ login ผ่าน LINE app
- [ ] ทดสอบ admin login ผ่าน browser
- [ ] ตรวจสอบว่าหน้า `/` และ `/report` ต้อง login ผ่าน LINE
- [ ] ตรวจสอบว่าหน้า `/admin/*` ต้อง admin login
