# Montblanc Bathrooms

Vite + React site, deployed on Vercel.

- `npm install` then `npm run dev` to run locally
- Enquiry form posts to `/api/lead` (Vercel function, emails via Resend)
- Env vars on Vercel: `RESEND_API_KEY`, `LEAD_TO_EMAIL`, optional `LEAD_FROM_EMAIL`
- Content/images are the defaults in `src/lib/contentDefaults.js` and the `DEFAULT_*` arrays in `src/components/site/`
