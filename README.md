# Trac (Finn) Huynh: portfolio

Personal site for Trac (Finn) Huynh, AI automation and integration engineer. One page that shows what I build, how I work, where I've delivered, and a project form that emails me directly.

## Stack

- Next.js 13 (app router), React 18, TypeScript
- Tailwind CSS 3 with light and dark themes
- Resend for the contact form email
- Vercel hosting and Vercel Analytics

## Run locally

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create `.env.local` (git ignored) for the contact form:

```
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=where_inquiries_go@example.com
```

Without `RESEND_API_KEY` the form returns a friendly error with a mailto fallback. Add the same two variables in Vercel under Settings, Environment Variables, then redeploy.

Resend's test sender (`onboarding@resend.dev`) only delivers to the email on your Resend account. Verify a domain in Resend to send anywhere else.

## Where things live

| Path | What |
|---|---|
| `constants/index.ts` | All site content: profile, stats, services, work, brands, skills, stack, case study |
| `app/page.tsx` | Page layout and sections |
| `app/ProjectForm.tsx` | Multi step "Start a project" dialog |
| `app/api/contact/route.ts` | Sends form submissions through Resend |
| `app/IntegrationHub.tsx` | Animated platform integration diagram |
| `app/icons.tsx` | Shared line icons |
| `app/globals.css` | Theme tokens, motion and print styles |
| `public/logos`, `public/icons` | Company logos and tool icons |

To change wording, edit `constants/index.ts`; the page updates from it.

## Scripts

| Command | What |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Credits

Tool icons from [Simple Icons](https://simpleicons.org) (CC0). Line icons follow [Lucide](https://lucide.dev) shapes (ISC). Company logos belong to their owners.
