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
| `src/lib/content.ts` | All copy: nav, projects, process steps, values, budgets, footer links, WhatsApp number and phone |
| `src/app/globals.css` | Design tokens (colours, fonts, easing), grain, reveal and loop animations |
| `src/lib/enquiry.ts` | Contact-form validation (shared by browser and server) and the WhatsApp message |
| `src/app/actions.ts` | Server action that emails an enquiry (used when the form is set to email) |
| `src/components/` | One file per section, in page order: `loader`, `nav`, `hero`, `wall`, `about`, `work`, `process`, `services` (+ `service-visuals`), `studio`, `contact-section` (+ `contact`), `footer`, plus `contact-fab` (floating WhatsApp and Call buttons) |
| `public/work/` | Project screenshots (homepages captured at 1440×1163; Ṣùkúù from Figma) |

## Behaviour

- **Loader** plays on the first visit of a browser session, then is skipped
  (`sessionStorage` key `pt-loaded`). It is also skipped for reduced motion.
- All looping animations follow the Figma prototype timings and stop for
  `prefers-reduced-motion`. Service-card loops pause when off screen.
- The About statement lights up word by word as it scrolls into view.

## Contact form

The form currently goes to **WhatsApp**: on submit it checks the fields, then
opens a chat with +234 706 362 3539 with the enquiry filled in (name, email,
needs, budget, message). The visitor presses send in WhatsApp. If the browser
blocks the new tab, the confirmation dialog has an "Open WhatsApp" button instead.

Floating **Call** and **Chat on WhatsApp** buttons sit at the bottom right (on
large screens they appear once the page scrolls past the hero's scroll cue), and
the footer's "Talk to us" column links to both. The number lives in
`WHATSAPP_NUMBER` and `PHONE` in `src/lib/content.ts`.

Budgets: four ranges per currency plus "Custom amount", which lets the visitor
type their own figure. Edit them in `BUDGETS` in `src/lib/content.ts`.

### Switching the form to email

Set `CONTACT_CHANNEL = "email"` in `src/lib/content.ts`. Enquiries are then emailed
through [Resend](https://resend.com), with the visitor's address as reply-to:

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

## Projects

`PROJECTS` in `src/lib/content.ts` are the large tiles; `MORE_PROJECTS` fill the
smaller grid below, where the first six show until "Show all". To add one, save a
homepage screenshot to `public/work/` (1440×1163 fits the tile without cropping)
and add an entry with `name`, `category`, `image` and, if it's public, `href`.

## Still to do

- **Social links**: LinkedIn, Instagram and X in `FOOTER_COLUMNS` point to `#`.
- **Projects without links**: 69 Entertainment (the site's SSL certificate is
  invalid) and Peoples Advisor (suspended by its host) have no `href` until
  they're back up. Scan If Hurt, Ruthless Engine and Pagio CRM only have public
  sign-in pages, so their tiles show those; swap in dashboard screenshots if you
  have them.
