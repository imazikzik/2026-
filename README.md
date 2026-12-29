# OUR YEAR, IN FRAME. — 2026 Annual Archive

A Next.js digital magazine for a two-person year-in-review archive.

## Included
- Editorial-style responsive landing page
- Chapters, individual spotlights, shared moments
- Public like button (each click adds a like)
- Guestbook with optional nickname (anonymous if left blank)
- Guestbook messages appear immediately
- Supabase SQL schema with Row Level Security policies

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and anon/publishable key.
5. Run the SQL in `supabase/schema.sql` in Supabase SQL Editor.
6. Run `npm run dev` and open http://localhost:3000.

Without Supabase credentials, the magazine layout still renders, but likes and guestbook cannot be saved.

## Deploy
Push this folder to a GitHub repository, import the repository into Vercel, and add the two environment variables from `.env.example` in Vercel Project Settings > Environment Variables. Redeploy after adding them.

## Important
This starter is a public, link-shareable site, not password-protected. Anyone with the URL can access it, and public messages are visible immediately. Add rate limiting/CAPTCHA and moderation tooling before sharing widely. Do not put Supabase service-role keys in browser code.
