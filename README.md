# Philtech — website

Next.js 16 (App Router) + Tailwind CSS 4, built from the Figma file
[Philtech — Website](https://www.figma.com/design/b31IjsrsFZslMoWGCELiUM/Philtech-%E2%80%94-Website).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/content.ts` | All copy: nav, projects, process steps, values, budgets, footer links |
| `src/app/globals.css` | Design tokens (colours, fonts, easing), grain, reveal and loop animations |
| `src/app/actions.ts` | Server action behind the contact form (validation, sends the email) |
| `src/components/` | One file per section, in page order: `loader`, `nav`, `hero`, `wall`, `about`, `work`, `process`, `services` (+ `service-visuals`), `studio`, `contact-section` (+ `contact`), `footer` |
| `public/work/` | Project screenshots exported from Figma |

## Behaviour

- **Loader** plays on the first visit of a browser session, then is skipped
  (`sessionStorage` key `pt-loaded`). It is also skipped for reduced motion.
- All looping animations follow the Figma prototype timings and stop for
  `prefers-reduced-motion`. Service-card loops pause when off screen.
- The About statement lights up word by word as it scrolls into view.

## Contact form email

Enquiries are emailed to you through [Resend](https://resend.com). The visitor's
address is set as reply-to, so you can answer by hitting Reply.

1. Sign up at resend.com **with the inbox that should receive enquiries**.
   Until you verify a domain, Resend's test sender can only deliver to that address.
2. In Resend, go to API Keys → Create API key (Sending access).
3. Put the key in `.env.local` as `RESEND_API_KEY` (git-ignored; see `.env.example`).
   On your host (e.g. Vercel), add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` as
   environment variables too.
4. Optional, later: verify your own domain in Resend and set `CONTACT_FROM_EMAIL`
   (e.g. `Philtech Website <hello@yourdomain.com>`) so mail comes from your brand.

Without a key the form shows "Sorry, your message didn't go through" and the
server logs which variable is missing. A hidden honeypot field drops most bot
submissions. The email template is in `src/lib/enquiry-email.ts`.

## Still to do

- **Social links**: LinkedIn, Instagram and X in `FOOTER_COLUMNS` point to `#`.
- **Project links**: add an `href` to any project in `PROJECTS` to make its card
  link out.
