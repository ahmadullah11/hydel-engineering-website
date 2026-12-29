# Hydel Engineering Co. website

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod and Resend.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New > Project** and import the repository. The defaults are correct.
3. Under **Environment Variables**, add the keys below.
4. Select **Deploy**.

| Variable | Needed for | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | Contact form | Create at https://resend.com/api-keys |
| `CONTACT_FROM_EMAIL` | Contact form | Must use a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Contact form | Inbox for enquiries. Defaults to the company email |
| `NEXT_PUBLIC_SITE_URL` | SEO links | For example `https://www.example.com`. Defaults to the Vercel production domain |

Until a domain is verified in Resend, the test sender `onboarding@resend.dev` delivers only to the
email address of your own Resend account.

Without `RESEND_API_KEY` the site works, but the contact form shows an error with the company email
and phone number.

The site does not use a database. `/api/health` checks one only if `DATABASE_URL` is set. The `.env`
file holds a local development address for it; do not upload that file to Vercel.

## Edit the content

| File | Contents |
| --- | --- |
| `data/company.ts` | Contact details, home and About text, organogram, equipment, field work gallery |
| `data/services.ts` | The 8 services |
| `data/team.ts` | The 8 team members |
| `data/projects.ts` | The 34 projects |
| `data/images.ts` | Every photo path and its alt text |

## Photos

Photos come from the firm profile and are in `public/images/` (`logo.png`, `team/`, `field/`, `og-image.jpg`).
`data/images.ts` sets which photo appears where, with its alt text. Project cards reuse field photos, so the
site notes that they are illustrative. Add `public/images/team/naqib-ullah.jpg` to replace his initials.
Higher-resolution originals will look sharper, especially the home page banner (`field/dam.jpg`).

## Folder structure

```
data/                    Site content (typed)
public/images/           Photos: main, projects/, gallery/, team/
src/
  app/
    layout.tsx           Fonts, navbar, footer, JSON-LD
    page.tsx             Home
    about/ services/ team/ projects/ contact/
    api/contact/route.ts Contact form email (Resend)
    api/health/route.ts  Health check
    not-found.tsx        404 page
    sitemap.ts robots.ts icon.svg globals.css
  components/
    layout/              Logo, navbar, footer
    ui/                  Headings, buttons, modal, image frames, wave lines
    about/ team/ projects/ contact/
  lib/                   Metadata helper, form validation, file check
```

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
