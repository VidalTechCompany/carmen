# Carmen Fruits Ltd Enterprise Platform

Premium enterprise-grade agricultural website and scalable foundation for an Agri-Commerce platform.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS + shadcn/ui-style component system
- Framer Motion, Lucide React
- React Hook Form + Zod validation
- TanStack Query + Axios
- Supabase (PostgreSQL, Auth, Storage, Realtime, RLS)
- Deployment targets: Vercel + Supabase Cloud

## Project Structure

- app/: routing, pages, API routes, SEO files
- components/: reusable UI, layout, forms, sections, dashboard widgets
- contexts/: theme and query providers
- hooks/: reusable client hooks
- lib/: constants, SEO utilities, Supabase clients
- services/: API integrations
- types/: shared TypeScript contracts
- utils/: rate limit + security helpers
- styles/: global design tokens
- supabase/: SQL migrations and RLS policies

## Features Implemented

- Multi-page corporate website (Home, About, Products, Services, Farmers, Compost Manure, Gallery, Blog, Contact)
- Admin surface (login, forgot password, dashboard, and all module routes)
- Supabase auth integration scaffolding and middleware-protected admin routes
- Enterprise UI components including navbar, footer, cards, forms, table, modal, drawer, sidebar, breadcrumb, pagination
- Framer Motion section animations, counters, and interactive cards
- Contact, newsletter, quote, and farmer application API endpoints with Zod validation
- Security hardening: response headers, rate limiting, sanitization helpers
- SEO: Metadata API, Open Graph, Twitter cards, JSON-LD, robots, sitemap, canonical metadata
- Error handling pages: loading, error boundary, and 404

## Local Setup

1. Copy environment template:
   - `copy .env.example .env.local` (Windows)
2. Fill Supabase keys in `.env.local`.
3. Install dependencies:
   - `npm install`
4. Run development server:
   - `npm run dev`

## Supabase Setup

1. Apply SQL schema from `supabase/migrations/20260706_init.sql`.
2. Apply policies from `supabase/policies/rls.sql`.
3. Create storage buckets for product images, gallery, and farmer documents.
4. Seed roles and permissions records (`admin`, `editor`, etc.).

## Deployment

- Deploy frontend to Vercel.
- Set environment variables in Vercel project settings.
- Host database and auth/storage in Supabase Cloud.

## Next Modules

1. Replace static admin modules with full CRUD data grids and server actions.
2. Connect API routes to Supabase tables and storage uploads.
3. Add role-aware permission checks in dashboard UI/actions.
4. Integrate analytics events, transactional emails, and automated backups.
