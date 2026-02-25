# SmartSlot

Production-ready MVP starter for a multi-tenant Salon Appointment SaaS.

## Stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS + shadcn-style UI components
- Supabase Auth (Phone OTP), Postgres, and RLS

## Setup
1. Copy `.env.example` to `.env.local` and add Supabase keys.
2. Run SQL in `supabase/schema.sql` in your Supabase SQL editor.
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```

## Architecture
- `business_id` isolates tenant data across all business tables.
- RLS policies enforce tenant isolation.
- Public booking route: `/book/[businessSlug]`.
- Protected app routes via `middleware.ts`.


## Local run checklist
- Create `.env.local` from `.env.example`.
- In Supabase Auth settings, enable Phone provider and configure SMS OTP provider credentials.
- Run SQL from `supabase/schema.sql` before logging in.
- Start dev server with `npm run dev` (or `npm run dev:host` for LAN access).
