# App conventions

Applies when working under `src/app`. Coding standards stay in the root `AGENTS.md`.

## Current phase

Landing foundation: light homepage hero, How It Works, and `/start` create entry.

Do not add pricing, FAQ, auth, backend, full CV editor, billing, or admin unless the product owner asks. Those stay in `docs/plan.md`.

Hero and type direction follow the approved light green/white references. Inspiration only — do not copy the sample React app pixel-for-pixel.

## Copy and claims

- Describe the product without promising a workflow that is not built.
- Primary CTA goes to `/start`. That route collects a path and basics for this browser session only.
- Do not invent employers, metrics, company logos, or legal text.
- Sample CV preview names are placeholders, not real people.
- No emoji in the interface. Use a Lucide icon only when it adds meaning.

## Visual system

Tokens live in `src/styles.css`. Use them through Tailwind utilities.

- Page background is soft white (`surface` / `#FAFBF8`). Navy is for text and structure, not a hero wash.
- Green is the action colour. Primary buttons use `bg-green` with white text. Links use `text-green-ink`.
- Plus Jakarta Sans is the UI typeface.
- One header. Keep sections few and purposeful.
- Motion: `animate-rise`, paper float, underline draw. Respect `prefers-reduced-motion`.
- Respect the global focus ring. Do not remove outlines.

## Components

| Piece     | Where                               | Use                                                     |
| --------- | ----------------------------------- | ------------------------------------------------------- |
| Button    | `a[appButton]`, `button[appButton]` | `primary`, `secondary`, `ghost`; sizes `sm`, `md`, `lg` |
| Text link | `a[appTextLink]`                    | Inline links on light surfaces                          |
| Logo      | `app-logo`                          | Brand mark in the header                                |
| Container | `app-container`                     | Page width and horizontal padding                       |
| Section   | `section[appSection]`               | `tone`: `surface`, `paper`, `mist`, `navy`              |
| Header    | `app-site-header`                   | The only navigation shell                               |
| CV paper  | `app-cv-paper`                      | Template preview with optional avatar                   |
| Field     | `app-field` + `appControl`          | Labelled controls on `/start`                           |

Keep new components standalone. Do not set `standalone: true` or `changeDetection`. Use `input()`, `output()`, `model()`, and `computed()`. Put host bindings in the `host` object.
