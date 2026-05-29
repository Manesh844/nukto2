# Nukta.Shop

Nukta.Shop is a full-stack Next.js e-commerce platform scaffold for Pakistani shoppers with bilingual UI moments, cart/checkout, account pages, a Nukta Coin wallet, and a hidden admin dashboard.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Zustand
- NextAuth credentials scaffold
- Prisma schema for PostgreSQL
- Mock data until Supabase/Neon is connected

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Admin is intentionally hidden from the public site. Open `http://localhost:3000/admin` directly and use:

```text
admin1 / admin1
```

## Database

`prisma/schema.prisma` defines the production-ready models. Add a real `DATABASE_URL`, then run Prisma migrations when the PostgreSQL database is ready.

## Deployment

Create a GitHub repository named `nukta-shop`, push this code, connect the repo to Vercel, and copy `.env.example` values into Vercel environment variables.
