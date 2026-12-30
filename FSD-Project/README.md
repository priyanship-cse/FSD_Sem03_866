# GOVT TRACK — One Platform. All Government Services.


Live Url - https://fsd-866-2hzl93uxo-neox13.vercel.app/

GOVT TRACK is a full-stack citizen services tracking platform built with **React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Prisma ORM, and PostgreSQL**.

> **Disclaimer:** This is an independent demonstration platform. It is not affiliated with the Government of India and uses realistic demo data where official government APIs are unavailable.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM, Axios, Lucide React, Recharts
- **Backend:** Node.js, Express.js, TypeScript, JWT, Bcryptjs, Multer, Zod, Helmet, Express Rate Limit
- **Database:** PostgreSQL + Prisma ORM

## Quick Start (VS Code Terminal)

### 1. Configure Environment
Copy `.env.example` to `.env` in the root directory and update `DATABASE_URL` with your PostgreSQL credentials:
```bash
cp .env.example .env
```

### 2. Install Dependencies
```bash
npm install
cd server && npm install
cd ../client && npm install
```

### 3. Setup PostgreSQL Database & Seed Demo Data
```bash
cd server
npx prisma generate
npx prisma db push
npm run db:seed
```

### 4. Run Development Servers
From the root `govt-track` directory:
```bash
npm run dev
```
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

### 5. Demo Accounts
- **Citizen:** `citizen@govtrack.in` / `Citizen@123`
- **Admin:** `admin@govtrack.in` / `Admin@123`

### 6. Run Tests & Production Build
```bash
npm test
npm run build
```
