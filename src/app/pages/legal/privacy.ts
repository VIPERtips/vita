import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Section } from '../../shared/ui/section';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-privacy',
  imports: [Section, TextLink, RouterLink],
  template: `
    <section
      appSection
      tone="paper"
      class="min-h-[calc(100dvh-5rem)]"
      aria-labelledby="privacy-heading"
    >
      <div class="mx-auto max-w-2xl py-4">
        <p class="rounded-panel bg-green-soft px-4 py-3 text-sm text-green-ink">
          Draft for review. This is not final legal advice.
        </p>
        <h1 id="privacy-heading" class="type-title mt-8 text-balance">Privacy Policy</h1>
        <div class="mt-6 space-y-5 text-base leading-8 text-muted">
          <p>
            CV Studio aims to collect only the information needed to help you create career
            documents. Authentication is handled by Clerk when you create an account.
          </p>
          <p>
            Guest progress on the start flow stays in your browser for the session. Signed-in
            profile and document storage will be described here once those features are live.
          </p>
          <p>
            We do not intend to use your CV content to train AI models without explicit, informed
            consent. Third-party processors used for auth or future AI features will be listed when
            connected.
          </p>
          <p>
            Contact details for privacy requests will be added before launch. Until then, treat this
            page as a working draft.
          </p>
        </div>
        <p class="mt-10">
          <a appTextLink routerLink="/">← Back to homepage</a>
        </p>
      </div>
    </section>
  `,
})
export class Privacy {}
