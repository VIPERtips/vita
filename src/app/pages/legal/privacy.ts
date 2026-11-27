import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-privacy',
  imports: [TextLink, RouterLink],
  template: `
    <div class="relative min-h-[calc(100dvh-5rem)] overflow-hidden">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_70%)]"
      ></div>
      <div class="relative mx-auto max-w-2xl px-5 py-16 sm:px-10">
        <p class="type-kicker text-green-ink">Legal</p>
        <h1 id="privacy-heading" class="type-title mt-4 text-balance">Privacy Policy</h1>
        <p class="mt-6 rounded-[1rem] border border-green/20 bg-green-soft/80 px-5 py-4 text-sm leading-7 text-green-ink">
          Draft for review. This is not final legal advice.
        </p>
        <div class="mt-10 space-y-5 text-base leading-8 text-muted">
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
        <p class="mt-12">
          <a appTextLink routerLink="/">← Back to homepage</a>
        </p>
      </div>
    </div>
  `,
})
export class Privacy {}
