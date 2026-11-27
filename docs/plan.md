# Build Plan: CV Studio

`project.md` is the product source of truth. This plan defines build order and scope.

## Working Rules

- Build phases in order. Do not skip ahead without product-owner approval.
- The first milestone is intentionally small: foundation, reusable components and the homepage hero only.
- Do not implement features simply because they appear in the future product specification.
- Confirm scope and acceptance criteria before each phase begins.
- Prefer small, reviewable changes and a working preview.
- Use Angular and Tailwind. Check dependency compatibility before adding libraries.
- Supabase is an option for future backend needs. Do not add it in Phase 0 unless a concrete requirement exists.
- Clerk is not yet selected. Complete an Angular compatibility and product-fit review before committing to an auth provider.
- Do not create accounts, request secrets through chat or commit credentials.
- The product owner must provide a hero design reference before the hero visual design is finalised.
- Any change to product scope, architecture, schema or design direction requires explicit approval.
- A phase is done only when all acceptance checks pass and the product owner has reviewed the preview.

---

## Phase 0 — Frontend Foundation and Hero

**Goal:** establish the Angular/Tailwind project, design system, reusable UI foundation and build only the homepage hero.

**No backend or auth integration required.**

### Lane A — Project and design foundation

- Create Angular application and confirm version/conventions.
- Configure TypeScript, linting, formatting and build scripts.
- Install and configure Tailwind CSS using the supported integration for the selected Angular version.
- Establish project folders and component conventions.
- Define initial colour, spacing, radius, border, typography, container and breakpoint tokens.
- Evaluate and choose fonts after reviewing the hero reference.
- Establish responsive layout utilities and page/container primitives.
- Integrate Lucide icons using an Angular-compatible package.
- Set global reset, body, focus, selection and reduced-motion foundations.
- Document basic component usage and styling conventions.

### Lane B — Reusable components and hero

- Build a reusable button system with purposeful variants and sizes.
- Build link and text styles.
- Build the page container and section/layout primitives.
- Build responsive navigation shell and mobile menu.
- Build reusable input/field styles only as foundation examples, not a complete form system.
- Build the homepage hero after the product owner attaches a reference image.
- Implement the hero's headline, supporting copy, CTA(s), visual composition and responsive behaviour according to the approved design.
- Add only interactions required by the hero.
- Ensure hero CTA destinations are honest. If the builder does not exist yet, use an agreed placeholder route or non-deceptive temporary action.

### Inputs required

- Hero reference image from the product owner.
- Approval of initial brand palette and typography direction.
- Repository/hosting access if preview deployment is required.

### Done when

- Angular app runs and builds cleanly.
- Tailwind is working.
- Design tokens and fonts are defined.
- Shared components are reusable and documented briefly.
- Navigation works at desktop and mobile widths.
- Hero has been designed against the supplied reference and approved.
- No other homepage sections or product workflows have been built.
- Preview is available and reviewed.
- Lint/build checks pass.

---

## Phase 1 — Landing Page Completion

**Goal:** complete the public homepage without starting the CV-generation product.

### Includes

- Implement How It Works section.
- Implement About section.
- Add contextual CTAs.
- Implement FAQ section with approved answers.
- Implement responsive footer.
- Establish public-page route structure.
- Add placeholder/legal navigation routes for Privacy Policy and Terms and Conditions, with content clearly marked for review rather than pretending legal copy is final.
- Review section flow, responsive layout, accessibility and visual consistency.
- Keep the existing hero intact unless a change is approved.

### Done when

- All agreed homepage sections are present.
- The page has one coherent navigation system.
- CTA destinations are clear and do not promise unavailable features.
- FAQ answers reflect confirmed behaviour.
- Footer links work.
- Privacy and Terms pages/routes exist as drafts awaiting review.
- Mobile, tablet and desktop layouts are reviewed.
- Build and lint pass.

---

## Phase 2 — Public Pages and Authentication Decision

**Goal:** establish public navigation and decide the account experience before wiring auth.

### Lane A — Public pages

- About page or approved homepage section arrangement.
- FAQ page or approved homepage section arrangement.
- Privacy Policy draft.
- Terms and Conditions draft.
- Contact/support destination once supplied.
- Public route structure and page metadata.

### Lane B — Authentication research and UI shell

- Review Clerk's current Angular SDK/support status, limitations and maintenance.
- Compare Clerk with Supabase Auth for the product's intended account, guest conversion, session, roles and future profile ownership needs.
- Document recommended provider and trade-offs.
- Seek product-owner approval.
- Build provider-agnostic sign-in/sign-up UI shell only after its visual direction is approved.
- Define intended guest-to-account conversion experience.

### Done when

- Public routes and navigation are reviewed.
- Legal drafts are clearly identified as drafts and have been reviewed by the owner.
- Auth recommendation is documented and approved.
- Preliminary auth UI is responsive and ready to integrate.
- No production auth credentials or account provisioning are required yet.

---

## Phase 3 — Authentication and Application Shell

**Goal:** implement approved auth and a basic authenticated shell.

### Includes

- Implement selected authentication provider.
- Sign-in, sign-up, sign-out and session handling.
- Route guards and server/API authorization approach as applicable.
- Basic account settings and identity display.
- Define roles only when required; admin access must be protected.
- Establish the authenticated application shell and navigation.
- Define account deletion and data-access approach.

### Done when

- Auth flows work in development/preview.
- Protected routes cannot be accessed without a valid session.
- Sign-out and session expiry behave correctly.
- User identity is handled safely.
- Auth provider integration is documented.
- No CV generation functionality is included unless separately approved.

---

## Phase 4 — Backend Foundation and Career Profile

**Goal:** implement persistent user career information and secure backend foundations.

### Includes

- Confirm backend needs and Supabase architecture.
- Configure dev project and environment variables.
- Establish schema, migrations and generated types.
- Implement RLS/ownership checks and test them.
- Career Profile data structure and CRUD.
- Education, work, attachment, projects, skills, courses, volunteering, languages and optional references.
- Profile completion and edit/resume flows.
- Private file storage if importing is in scope.
- Basic audit and deletion/retention strategy.

### Done when

- User can create and edit a partial or complete profile.
- Data persists and belongs to the correct user.
- Unauthorized access tests fail as expected.
- RLS/authorization policies are tested.
- Mobile profile flows work.
- Data deletion behaviour is defined and tested.

---

## Phase 5 — CV Creation, Editor and Templates

**Goal:** generate and edit a master CV from confirmed profile data.

### Includes

- AI/provider abstraction and secure server-side integration.
- Validated structured generation output.
- Truthfulness checks and user review.
- CV editor: edit, add, remove and reorder sections.
- Draft saving and version history.
- Shared document schema.
- Initial template system.
- Template preview and switching without losing content.
- PDF and DOCX rendering technical spike and implementation.
- Export validation for short and long profiles.

### Done when

- User can create a CV from profile information.
- Generated content does not invent facts.
- User can edit and save.
- Template switching preserves the content.
- PDF and DOCX exports are verified.
- Saved versions can be reopened.
- Error and retry states are handled.

---

## Phase 6 — Guest Creation and Job Tailoring

**Goal:** allow first-time users to experience value and support role-specific CV versions.

### Includes

- Guest session and limited draft flow.
- Guest data retention and conversion strategy.
- Generate a limited first CV without mandatory registration, if technically and operationally approved.
- Convert guest draft/profile into a registered account without losing data.
- Job-description input.
- Requirement analysis against real user evidence.
- Gap identification.
- Tailored CV generation.
- Separate versions for each target job.
- Explain changes and preserve master profile.

### Done when

- Guest flow works within agreed limits.
- Account conversion preserves user-approved data.
- Tailoring is evidence-based and does not invent qualifications.
- Tailored version does not overwrite master CV.
- Job descriptions and user data are handled securely.

---

## Phase 7 — Cover Letters and Document Library

**Goal:** support complete application documents and reusable document management.

### Includes

- Cover-letter generation for a vacancy or industry.
- Editable letter.
- Application email draft where approved.
- Export support.
- Document library.
- Rename, duplicate, delete and download.
- Version labels and clear master/application-specific distinctions.

### Done when

- Cover letters use confirmed facts.
- User can edit and export.
- Documents are saved and organised.
- Deletion and ownership rules work.
- User can find and reopen previous documents.

---

## Phase 8 — Pricing, Credits, Payments and Admin

**Goal:** add a validated business model and platform administration.

### Includes

- Validate pricing with target users.
- Research and test payment provider support for Zimbabwe and the intended customer methods.
- Define free limits, credits, pay-as-you-go and subscription entitlements.
- Credit ledger and usage enforcement.
- Payment integration with secure server-side verification.
- Admin metrics based on actual data.
- User management and support tools.
- Template management and publishing.
- AI configuration/version controls.
- Usage, errors and cost monitoring.
- Admin audit log.

### Done when

- Prices and entitlements are approved.
- Payment flow is tested end-to-end in a sandbox.
- Credits cannot be duplicated or bypassed.
- Admin actions are authorized and audited.
- Metrics are accurate and have defined meanings.
- No payment secrets are exposed.

---

## Phase 9 — Security, Quality and Launch Readiness

**Goal:** prepare the product for an intentional launch.

### Includes

- Security review.
- Authorization/RLS review.
- File-upload security.
- AI prompt-injection and data-leakage testing.
- Privacy, Terms and consent review.
- Data export and deletion tests.
- Accessibility audit.
- Mobile and cross-browser testing.
- Performance and dependency review.
- Error tracking and monitoring.
- Backup and recovery plan.
- Support process.
- Launch checklist and product-owner approval.

### Done when

- Critical security issues are resolved.
- Privacy and legal policies reflect real implementation.
- Main user journeys pass.
- Mobile and desktop quality is acceptable.
- Monitoring and support are ready.
- Product owner explicitly approves launch.

---

## Future Phases — Do Not Schedule Yet

These remain ideas until the core product has been validated:

- Application tracker.
- Interview preparation.
- Job discovery and vacancy aggregation.
- CV-writer/client workspace.
- Public API and developer integrations.
- B2B career-service tools.
- Regional localisation.
- Native mobile apps.
- Marketplace or automated applications.
