# Changelog

## [Unreleased] - 2025-01-XX

### Added ✨
- **LINE LIFF Integration** (Optional)
  - เพิ่มการ login ด้วย LINE Account
  - รองรับ LIFF SDK v2.32.1+
  - สามารถดึงข้อมูล profile จาก LINE
  - ส่งข้อความกลับไปยัง LINE chat
  - Component: `LiffProvider`, `LiffShareButton`
  - Hooks: `useLiff`, `useLiffContext`
  - API: `/api/auth/line`

### Changed 🔧
- **Login Page** รองรับ 2 โหมด: Admin และ LINE
- **LIFF เป็น Optional** - ไม่บังคับต้องมี LIFF ID
- แก้ไข Error 400 Bad Request จาก LIFF SDK เวอร์ชันเก่า

### Fixed 🐛
- แก้ปัญหา "This version of the LIFF SDK is no longer available outside the LIFF browser"
- เว็บสามารถเปิดได้ปกติแม้ไม่มี LIFF configuration

### Technical Details 🔨
- Updated `@line/liff` to v2.32.1
- LIFF initialization ไม่บล็อกการทำงานของแอป
- Graceful fallback เมื่อ LIFF ไม่ available
- Error handling ที่ดีขึ้นสำหรับ LIFF functions

### Documentation 📚
- เพิ่ม `LIFF_SETUP.md` - คู่มือการตั้งค่า LIFF แบบละเอียด
- เพิ่ม `LIFF_QUICKSTART.md` - Quick start guide (5 นาที)
- อัปเดต `README.md` พร้อมข้อมูล LIFF integration

---

## วิธีใช้งาน

### โหมดที่  1: Web ธรรมดา (ไม่ใช้ LIFF)
1. เปิด `http://localhost:3000/login`
2. เลือกแท็บ **Admin**
3. Login ด้วย username/password
4. ✅ ใช้งานได้ปกติ

### โหมดที่ 2: เปิดใน LINE LIFF
1. ตั้งค่า LIFF ID ใน `.env.local`
2. เปิดผ่าน LINE: `https://liff.line.me/YOUR-LIFF-ID`
3. เลือกแท็บ **LINE**
4. Login ด้วย LINE Account
5. ✅ ใช้งานได้พร้อม LINE features

### โหมดที่ 3: Hybrid
- Admin ใช้ username/password → เข้า `/admin`
- ผู้ปกครอง ใช้ LINE → เข้า `/report`
