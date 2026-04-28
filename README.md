# GymBuddy X

GymBuddy X is a modern, static gym website built with Next.js App Router, featuring animated UI, coach-style diet recommendations, a supplement store, and an admin panel for managing products and plans.

> This website is fully made by **Cursor AI**.

## Features

- High-tech, motion-rich homepage with real gym imagery from Unsplash
- Contact and membership registration form
- Diet recommendation page with 50+ realistic plans
- Supplement store with 50+ realistic products
- Admin login and panel to add diet plans and store products
- Global toast notifications using `react-hot-toast`
- Static export-ready setup with fast page loads

## Tech Stack

- Next.js 16 (App Router, static export)
- React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion
- shadcn-style reusable UI components
- TanStack Query
- Prisma ORM + Neon PostgreSQL config
- Stripe client/server integration scaffold

## Pages

- `/` - Homepage
- `/contact` - Registration form
- `/diet-recommendation` - Goal-based diet plans
- `/store` - Supplement catalog and Stripe checkout-ready flow
- `/admin` - Admin login + add product/add diet plan

## Admin Access (Demo)

- Email: `admin@gymbuddyx.com`
- Password: `admin123`

## Project Setup

1. Install dependencies:

```bash
pnpm install
```

2. Create `.env` file in project root:

```env
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
STRIPE_SECRET_KEY=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
```

3. Generate Prisma client:

```bash
pnpm prisma generate
```

4. Start development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
pnpm build
```

This project is configured for static output and can be deployed to static hosting platforms.

## Notes

- Admin-added products and diet plans are stored in browser local storage for static compatibility.
- Stripe is wired in demo-ready mode; add real keys and a checkout session endpoint for live payments.
