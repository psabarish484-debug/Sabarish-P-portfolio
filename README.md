# Sabarish P — Full-Stack Personal Portfolio

Full-stack personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, and **PostgreSQL** to showcase Cyber Security, AI Agent Governance, and Web3 projects.

## Architecture & Tech Stack
- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS, Lucide Icons
- **Backend API:** Next.js REST Route Handlers (`GET /api/projects`, `POST /api/contact`)
- **Database:** PostgreSQL with Prisma ORM (`Project` and `ContactMessage` models)
- **Deployment:** Vercel

## Local Setup & Deployment
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set your PostgreSQL connection string (`DATABASE_URL`).
3. Push the Prisma schema to your database:
   ```bash
   npx prisma db push
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
