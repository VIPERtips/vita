# Landing foundation

Angular 22, standalone components, Tailwind CSS 4, Plus Jakarta Sans, Lucide via `@lucide/angular`.

Product behaviour: `docs/product.md`. Build order: `docs/plan.md`.

## Tokens

Defined in `src/styles.css` with Tailwind `@theme`.

| Token        | Value     | Use                                   |
| ------------ | --------- | ------------------------------------- |
| `navy`       | `#0B1738` | Headings and structure                |
| `green`      | `#1D9E50` | Primary buttons, accents              |
| `green-dark` | `#157C3E` | Button hover                          |
| `green-ink`  | `#27603D` | Link and label text on light surfaces |
| `green-soft` | `#EDF5E9` | Soft fills, badges                    |
| `surface`    | `#FAFBF8` | Page background                       |
| `paper`      | `#FFFFFF` | Cards, header                         |
| `ink`        | `#0B1738` | Body text                             |
| `muted`      | `#5D6976` | Secondary text                        |
| `line`       | `#E3E8DF` | Borders                               |

Primary buttons use white text on `green`. That meets the large-text contrast minimum for bold UI controls.

## Routes

- `/` — hero, How It Works, About, FAQ, next-step CTA
- `/start` — two-step create entry, then a session summary
- `/sign-in`, `/sign-up`, `/account` — Clerk auth (see `docs/auth.md`)
- `/privacy`, `/terms` — legal drafts for review

## Motion

`rise-in`, paper float, underline draw, and a slow orbit on the hero. Disabled under `prefers-reduced-motion`.
