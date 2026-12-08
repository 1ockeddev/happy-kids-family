This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- 🌻 **KinderCare Management System** - ระบบจัดการโรงเรียนอนุบาล
- 💬 **LINE LIFF Integration** - เข้าสู่ระบบด้วย LINE Account
- 📋 **Daily Reports** - รายงานรายวันสำหรับผู้ปกครอง
- 👨‍💼 **Admin Dashboard** - แดชบอร์ดสำหรับผู้ดูแล
- 🔐 **Dual Authentication** - รองรับ Admin login และ LINE login

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL database
- LINE Developers Account (for LIFF features)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Configure environment variables in `.env.local`:

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=school_attendance
DB_USER=postgres
DB_PASSWORD=your-password

# Admin Auth
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
AUTH_SECRET=your-long-random-secret-key

# LINE LIFF (Optional - see LIFF_SETUP.md)
NEXT_PUBLIC_LIFF_ID=your-liff-id-here
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## LINE LIFF Integration

This app supports LINE Login through LIFF (LINE Front-end Framework).

### Quick Setup

1. Create a LIFF app at https://developers.line.biz/console/
2. Add LIFF ID to `.env.local`
3. See [LIFF_QUICKSTART.md](./LIFF_QUICKSTART.md) for step-by-step guide

### Features

- ✅ Login with LINE Account
- ✅ Get user profile (name, picture)
- ✅ Dual login mode (Admin + LINE)
- ✅ Send messages to LINE chat
- ✅ Detect if opened in LINE app

For detailed documentation, see [LIFF_SETUP.md](./LIFF_SETUP.md)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
