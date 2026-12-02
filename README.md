# Gideon Tross — Portfolio

Responsive Next.js portfolio for Gideon Tross. Built with the App Router, TypeScript, Tailwind CSS, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content updates

- Profile and navigation: `src/data/profile.ts`
- Skill categories and temporary percentages: `src/data/skills.ts`
- Services: `src/data/services.ts`
- Projects: `src/data/projects.ts`
- Certificates: `src/data/certificates.ts` (empty until confirmed certificates are supplied)
- Portrait: `public/images/gideon-portrait.jpeg`
- African Ark system screenshot: `public/images/african-ark-management-system.png`

The home page renders six project cards: confirmed projects and placeholders for future work. Project detail pages are generated only for confirmed project records added to `src/data/projects.ts`.

## Contact email delivery

The contact form API uses Resend from the server. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` after Gideon supplies the recipient address and service details. The form reports an unavailable state until all three values are configured. Do not expose these values to client code or commit `.env.local`.

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` after the final production domain is confirmed so generated social metadata uses its canonical URL. Until then, local development uses `http://localhost:3000` and Vercel deployments use Vercel's assigned deployment URL.

## Checks

```bash
npm run lint
npm run build
```
