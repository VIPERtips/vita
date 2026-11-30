# App conventions

Applies when working under `src/app`. Coding standards stay in the root `AGENTS.md`.

## Current phase

Phase 1 landing plus Clerk auth, a first-login career profile, a simple dashboard, and an approved pricing preview page.

The homepage opens with a full-screen hero that ends on the scroll cue, then a large swipeable CV layout section, then How Vita works. Templates, About us, and Pricing are their own routes. FAQ sits in the footer. Primary create CTA is “Build my CV” and goes to `/start`.

After sign-in or sign-up, people go to `/dashboard`. A missing or unfinished career profile opens `/onboarding`, where they can fill it in or skip. Google and LinkedIn names, emails, and photos are prefilled and can be edited. Profiles are stored in Supabase when `NG_APP_SUPABASE_URL` and `NG_APP_SUPABASE_ANON_KEY` are set. Otherwise they stay in this browser. The table migration is `supabase/migrations/20261129183000_create_profiles.sql`.

A first draft can be built by a guest on `/start`, and by a signed-in person on Tailor and Cover letters. It calls Vertex through `server/generate.mjs` and may use only facts the person wrote. Do not add checkout, billing, a full editor, or admin unless asked.

## Auth

- Publishable key comes from `NG_APP_CLERK_PUBLISHABLE_KEY` in `.env` (see `.env.example` and `docs/auth.md`).
- Google and LinkedIn are enabled in the Clerk Dashboard SSO settings, not in app code.
- Never put Clerk secret keys in the frontend.
- Without a publishable key the app still runs; auth pages show a setup message.

## Copy and claims

- Describe the product without promising a workflow that is not built.
- Primary create CTA goes to `/start`. Account CTA goes to Clerk routes when configured.
- Pricing copy must stay labelled as proposed / preview. No checkout until Phase 8.
- Do not invent employers, metrics, company logos, or final legal text. Privacy/Terms are drafts.
- Sample CV preview names are placeholders, not real people.
- No emoji in the interface. Use a Lucide icon only when it adds meaning.
- Never use an em dash in interface copy. Use a comma, full stop, colon, or parentheses.

## Visual system

Tokens live in `src/styles.css`. Use them through Tailwind utilities.

- Page background is soft white (`surface`). Navy is for text and structure.
- Green is the action colour. Primary buttons use `bg-green` with white text.
- Plus Jakarta Sans is the UI typeface.
- Sticky pill navigation lives on the `app-site-header` host.
- Respect `prefers-reduced-motion` and global focus styles.

## Components

| Piece | Where | Use |
| --- | --- | --- |
| Button | `a[appButton]`, `button[appButton]` | `primary`, `secondary`, `ghost`; `sm`, `md`, `lg` |
| Text link | `a[appTextLink]` | Inline links |
| Logo | `app-logo` | Brand mark |
| Container / Section | `app-container`, `section[appSection]` | Layout |
| Header / Footer | `app-site-header`, `app-site-footer` | Shell |
| CV paper | `app-cv-paper` | Template preview |
| Field | `app-field` + `appControl` | `/start` basics |

Keep new components standalone. Do not set `standalone: true` or `changeDetection`. Use `input()`, `output()`, `model()`, and `computed()`. Put host bindings in the `host` object.
