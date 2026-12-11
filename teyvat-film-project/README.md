# TEYVAT FILM PROJECT

Official website starter for TEYVAT FILM PROJECT.

## Stack
- Static HTML / CSS / JavaScript
- Vercel hosting and serverless functions
- Supabase database and authentication
- Cloudinary image storage
- YouTube embeds for video playback

## Local development
1. Install Node.js (LTS).
2. Install Vercel CLI: `npm install`
3. Run: `npx vercel dev`

The public pages can also be previewed locally with a static server, but API routes require the Vercel development server.

## Initial setup
1. Create a GitHub repository and push this project.
2. Import the repository into Vercel.
3. Create a Supabase project.
4. Review `supabase/schema.sql`, then apply it in the Supabase SQL Editor.
5. Set the Supabase project URL and anon/publishable key in `public/assets/config.js`.
6. Create the single administrator account in Supabase Auth.
7. Configure Cloudinary and add these environment variables in Vercel:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

Never put `CLOUDINARY_API_SECRET` or the Supabase service role key in files under `public/`.

## Important implementation status
This is the initial foundation, not a finished production system.

Implemented:
- Responsive public-site shell and navigation
- HOME, PROJECTS, CONTESTS, VIDEO WORKS, NEWS, BLOG pages
- Homepage image carousel with replaceable placeholder images
- Initial Supabase schema
- Admin login screen foundation
- Cloudinary signature endpoint foundation

Not yet implemented:
- Secure administrator authorization and admin CRUD screens
- Cloudinary upload authorization (the endpoint currently requires Supabase token verification before production use)
- Contest submission and email verification workflow
- Entry moderation workflow
- Voting eligibility, one-time codes, vote validation and tallying
- Contest-specific public detail pages and archives
- NEWS/BLOG/PROJECTS full content editor
- Production policies, rate limits, audit log and backups

Do not enable public submissions or voting until the server-side authorization, RLS policies, secure voting transaction/RPC, rate limits and email delivery have been implemented and tested.

## Image replacement
Replace the sample URLs in `public/assets/data.js` with approved image URLs. Recommended hero ratio: 16:9 or wider. Use optimized WebP/AVIF where possible. The final hero images will be managed through Cloudinary and the admin interface in a later phase.

## Deployment
Vercel automatically deploys from the connected GitHub repository. Add environment variables in Vercel Project Settings before enabling integrations.
