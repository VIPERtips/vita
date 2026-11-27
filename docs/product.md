# Project Specification: CV Studio

> Working name only. Final product name, domain and brand identity remain undecided.

## 1. Product Overview

CV Studio is a Zimbabwe-first career-document service that helps students, attachment seekers, graduates, job seekers and working professionals create and maintain career documents.

The core proposition is not “generate one CV and leave.” Users build or import a reusable career profile and use it to create, improve and tailor documents for different opportunities.

The first development milestone is deliberately limited to the frontend foundation and the homepage hero. The rest of the product is documented so that future phases have a clear direction without prematurely implementing them.

## 2. Product Vision

Make professional career documents easier and more affordable to create, maintain and adapt for real opportunities.

## 3. Target Users

- Students and industrial attachment / internship applicants with limited work experience.
- Recent graduates and graduate-programme applicants.
- Job seekers who need a first CV or want to improve an existing one.
- Working professionals applying for new roles.
- Career changers who need to communicate transferable skills truthfully.
- CV writers and small career-support businesses (future segment).

## 4. Product Principles

1. Truthful content: never invent qualifications, employers, dates, skills, responsibilities, achievements, metrics or references.
2. Editable output: users must review and change generated content.
3. Reusable profile: maintain a master profile and create application-specific versions without overwriting it.
4. Accessible and readable: document layouts must prioritise clarity, printability and common recruitment-system compatibility.
5. Mobile-first: core journeys must work on mobile screens.
6. Low-friction entry: let people explore the service before requiring an account where feasible.
7. Transparent AI: explain what the AI changed or suggested, and allow review.
8. Zimbabwe-first, internationally usable: understand local education and early-career pathways while supporting wider conventions.
9. Affordable: pricing should be understandable and suitable for the target market.
10. No false promises: do not guarantee employment, interviews or ATS acceptance.

## 5. Brand and Design Direction

### 5.1 Inspiration

The requested visual direction takes inspiration from First Capital Bank Zimbabwe's restrained navy, green and white palette. This is colour inspiration only. Do not use their logo, assets, exact branding, or imply any partnership or affiliation.

Working palette:

- Navy: `#0B1738`
- Deep navy: `#071126`
- Green: `#20B45A`
- Bright green: `#36C66B`
- White: `#FFFFFF`
- Warm neutral surface: `#F7F8FA`
- Main text: `#182235`
- Muted text: `#657084`
- Border: `#E3E7ED`

These are provisional tokens and may be refined during the design-foundation phase. Use green as an accent and action colour, not as a large decorative wash. Avoid gradients unless the reference specifically warrants a restrained use.

### 5.2 Visual principles

- Premium, professional, confident and welcoming.
- Clear visual hierarchy and generous spacing.
- Intentional alignment and consistent spacing.
- Use typography, layout and the product itself to create visual interest.
- Avoid generic AI-product layouts, stock imagery, excessive cards, dashboard-style stat tiles, gratuitous badges, excessive shadows, glassmorphism, decorative blobs and multiple competing navigation bars.
- Use real product previews or purposeful abstract visuals when appropriate.
- Use Lucide icons where an icon adds meaning. No emoji in the interface.
- Do not invent content or metrics for visual decoration.

### 5.3 Typography

Typography and font pairing will be selected in Phase 0 after reviewing the reference image and testing readability. Define a small type scale, heading/body styles, weights, line heights and responsive behaviour. Load fonts in a performant manner and provide fallbacks.

### 5.4 Motion

- Motion should clarify transitions, hierarchy or product behaviour.
- Use Angular's supported animation approach or a carefully selected motion library only after checking compatibility and bundle cost.
- Use CSS transitions for simple interactions.
- Do not animate everything.
- Respect reduced-motion preferences.
- Do not use animation to fake a loading or AI process that is not happening.

## 6. Homepage Information Architecture

The full homepage is expected to contain these sections, but implementation is phased.

### 6.1 Hero (first UI milestone)

Purpose: immediately explain the product, its value and the next action.

Expected elements, subject to reference/design approval:

- Main navigation with brand/name placeholder.
- Concise headline communicating the career-document value.
- Supporting copy in plain language.
- Primary CTA to begin creating a CV.
- Secondary CTA if useful, such as exploring how it works or templates.
- A visual showing the product or document transformation. Avoid unrelated stock imagery.
- Clear responsive layout and mobile navigation behaviour.

The hero is the only homepage section to be implemented in the initial UI milestone. Do not build the entire homepage in Phase 0.

**Reference image required:** the product owner will attach a visual reference. Do not finalise the hero layout or visual composition before reviewing it. The reference is inspiration, not a mandate to copy pixel-for-pixel.

### 6.2 How It Works

Explain the workflow in a short, understandable sequence, for example:

1. Add your information or import an existing CV.
2. Create a professional document.
3. Tailor it to an opportunity and review it.
4. Download and use it.

Keep the section visual and concise. Avoid unsupported claims or invented processing times.

### 6.3 About

Explain:

- Why the platform exists.
- Who it is built for.
- The problem it solves.
- Its approach to truthful, editable career documents.

Avoid generic mission statements and empty marketing claims.

### 6.4 Contextual Calls to Action

Use relevant CTAs at natural decision points. Do not repeat the same oversized CTA banner after every section. CTA wording and destination must match the actual functionality available at launch.

### 6.5 FAQ

Potential questions:

- Can I create a CV without signing up?
- What information do I need?
- Can I tailor a CV to a vacancy?
- Can I edit AI-generated content?
- Which file formats can I download?
- How are my personal details stored?
- What is free and what is paid?
- Can students or people without work experience use the platform?

Only publish answers once the corresponding product behaviour and policies are confirmed.

### 6.6 Footer

Include:

- Brand and short description.
- Main product navigation.
- Relevant informational links.
- Contact/support route once configured.
- Privacy Policy.
- Terms and Conditions.
- Copyright.

Keep the footer useful, restrained and responsive.

## 7. Public Pages and Legal Content

Expected public routes, to be implemented in later phases:

- Homepage.
- How it works (section or dedicated page depending on design).
- About.
- FAQ.
- Privacy Policy.
- Terms and Conditions.
- Authentication entry / sign-in / sign-up.
- Future pricing and template gallery pages, if supported by the product scope.

Privacy and Terms must be reviewed for the actual business, data handling, AI providers, payments and retention. Do not generate fake legal assurances or treat generic templates as legal advice.

## 8. Authentication Direction

Authentication should feel seamless and should not interrupt the initial value proposition unnecessarily.

The product owner has not yet selected Clerk or Supabase Auth. Before implementing authentication:

- Confirm current Angular compatibility, SDK support, limitations and maintenance status for Clerk.
- Compare Clerk with Supabase Auth for the required Angular architecture.
- Consider guest-first creation, account conversion, social/email sign-in, user profile ownership, session management and future roles.
- Make a recommendation with trade-offs, then get approval before locking the provider.
- Do not implement a fake auth flow or expose secrets in frontend code.

Authentication UI may be prepared as a reusable, provider-agnostic shell before the final provider is selected. A preliminary auth screen is not part of the first hero-only UI milestone.

## 9. Technology Direction

### Frontend

- Angular. Confirm and document the selected Angular version and project conventions at setup.
- TypeScript with strict settings where practical.
- Tailwind CSS.
- Lucide icons via a compatible Angular integration/package.
- Angular Router for page routing.
- Reactive forms for forms when they are introduced.
- Reusable, standalone components where suitable for the selected Angular version.
- Keep dependencies purposeful and compatible.

### Backend and data

- Supabase is the preferred backend option if backend functionality is needed.
- Supabase may provide Postgres, authentication (if selected), private storage, row-level security and server-side functions.
- The first phase does not need a database, AI integration or backend service.
- Do not create database tables, credentials or backend logic before a feature requires them and its data contract is approved.

### AI and document generation (future)

- AI calls must happen server-side, never with secret keys in the browser.
- AI output should follow validated structured schemas.
- Keep provider access behind a service boundary to allow provider changes.
- CV generation and document export require technical spikes before committing to a rendering approach.

### Hosting and environments

- Establish development and preview environments first.
- Production release is a later, explicit milestone.
- Keep environment variable names documented in an example file with no secrets.
- Avoid committing credentials.

## 10. Reusable Component Foundation

Phase 0 should create a small, deliberate component library, not a large UI framework clone.

Core components to consider:

- App shell / page container.
- Responsive navigation shell and mobile menu.
- Button variants and sizes.
- Text link.
- Form field wrappers, input, textarea and select styles.
- Checkbox, radio and toggle patterns only when needed.
- Surface / section primitives only where they are useful.
- Dialog/modal shell only if needed for the hero or foundational demonstration.
- Toast/notification pattern only when actual interactions need feedback.
- Loading, empty and error patterns documented for future use.
- Accessible focus styles.
- Responsive spacing and typography utilities.

Every component should have:

- Clear purpose and API.
- Consistent styling through tokens.
- Responsive behaviour.
- Keyboard and accessibility considerations.
- No unnecessary props or variants.
- A small preview/demo or usage example where practical.

Do not build components that the current phase cannot justify merely to populate a component catalogue.

## 11. Future Product Features (Not Phase 0)

### Career Profile Vault

Reusable structured profile including:

- Personal details controlled by the user.
- Education and qualifications, including O-Level/A-Level and tertiary education.
- Work history and achievements.
- Industrial attachment, internships and practical experience.
- Projects, research, volunteering and leadership.
- Skills with evidence.
- Certifications and courses.
- Awards, languages and memberships.
- Optional references and portfolio links.
- Career goals and target roles.

Support partial profiles. Do not force users to invent experience.

### CV creation and editing

- Guided profile entry.
- Import an existing CV, subject to a validated file extraction approach.
- Generate a CV from user-confirmed information.
- Editable sections.
- Reorder, hide and add sections.
- Save drafts and versions.
- Template switching without losing content.
- Preview and export PDF/DOCX.

### Job-specific tailoring

- User supplies a job description or vacancy content.
- Analyse requirements against actual profile evidence.
- Identify supported matches and gaps.
- Tailor wording without inventing facts.
- Produce a separate version, preserving the master CV.
- Explain meaningful changes.

Do not claim to predict hiring outcomes or guarantee ATS acceptance.

### Cover letters

- Generate a letter for a specific role, company or industry.
- Use confirmed user facts.
- Allow edits and export.
- Avoid fabricated company research.

### Document library

- Saved documents and versions.
- Rename, duplicate, delete and export.
- Distinguish master profile from application-specific documents.

## 12. Future Template System

Templates should be configurable and maintain a shared content schema, rather than being independent content silos.

Initial template categories may include:

- ATS-friendly single-column.
- Modern professional.
- Graduate / entry-level.
- Student / attachment.
- Experienced professional.

Admin template configuration may eventually include layout, typography, spacing, section order, optional elements and preview. A template must not compromise legibility or create misleading content.

## 13. Future Admin Capabilities

Potential admin functionality:

- Platform user and usage overview.
- User management with appropriate access controls.
- Template configuration and publishing.
- AI configuration/version management.
- Credit and entitlement management.
- Billing and payment records.
- Usage, failures and cost monitoring.
- Audit log for sensitive actions.

Admin metrics must be real and defined. No decorative or fabricated dashboard metrics.

## 14. Pricing and Monetisation (Hypotheses)

Pricing requires validation with users and payment-provider feasibility.

Possible model:

- Free tier with a limited number of creations/exports and basic templates.
- Pay-as-you-go for individual tailoring or cover letters.
- Affordable monthly plan for repeat applicants.
- Later CV-writer/business plan.
- Future API pricing based on usage.

Price points previously discussed are hypotheses, not commitments. Validate willingness to pay, payment methods available to Zimbabwean customers, transaction costs, AI costs and abuse controls before implementing billing.

## 15. Future Data Model (Conceptual Only)

Possible entities:

- User/account.
- Career profile.
- Profile section/item.
- Imported source document.
- CV document.
- Document version.
- Template.
- Job target / vacancy content.
- Tailoring analysis.
- Cover letter.
- Usage entitlement / credit ledger.
- Payment / transaction.
- Admin audit event.

The schema must be designed only when the relevant phase begins. Apply ownership checks and row-level security if Supabase is used.

## 16. Security and Privacy Requirements (Future Implementation)

- Minimise collection of personal data.
- Never put secrets in frontend bundles.
- Use server-side authorization in addition to UI hiding.
- If Supabase is used, implement RLS and test policies.
- Private uploads must not be publicly accessible by default.
- Use time-limited signed URLs where appropriate.
- Validate file type, size and content.
- Keep CV data and job descriptions out of unnecessary logs and analytics.
- Define retention, export and deletion workflows.
- Do not use personal CV data to train AI without explicit, informed consent.
- Protect AI workflows against prompt injection from pasted job descriptions and imported documents.
- Audit sensitive admin operations.
- Explain data processing and third-party AI use in the privacy policy.

## 17. Analytics and Success Metrics (Future)

Measure product events only when there is an implementation and privacy policy:

- Homepage CTA engagement.
- Start and completion of CV creation.
- Guest-to-account conversion.
- Profile completion.
- Document generation and export.
- Tailoring and cover-letter use.
- Repeat usage.
- Purchase conversion.
- Generation failures and cost per operation.

Avoid recording CV content, contact details or full job descriptions in analytics.

## 18. Scope Boundaries

### Initial milestone

- Angular app setup.
- Tailwind setup and design tokens.
- Font evaluation and setup.
- Shared reusable components and responsive foundation.
- Main navigation shell.
- Homepage hero only, designed after the owner supplies a reference image.
- Static/demo interactions only where required for the hero.
- Preview deployment and basic quality checks.

### Later phases

- Remaining homepage sections and public pages.
- Auth-provider decision and implementation.
- Supabase integration, if required.
- Profile creation and import.
- CV generation/editor/templates/export.
- Tailoring and cover letters.
- Billing, credits and admin.
- Security hardening and launch.

### Explicitly deferred

- Job scraping or aggregation.
- Auto-application.
- Employer marketplace.
- Social feed.
- Native mobile applications.
- Interview simulator.
- CV-writer marketplace.
- Public API and B2B integrations.
- Regional expansion beyond initial validation.

## 19. Definition of Done

A feature is complete when:

- It meets its agreed acceptance criteria.
- It works on supported mobile and desktop sizes.
- It uses the approved design tokens and shared components.
- It has no avoidable console errors.
- Accessibility and keyboard behaviour are checked.
- Loading, empty, error and success states are handled when relevant.
- Lint, type checks and build pass.
- A preview is reviewed by the product owner.
- No unrelated functionality or approved design has been broken.
