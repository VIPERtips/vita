import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Section } from '../../shared/ui/section';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-terms',
  imports: [Section, TextLink, RouterLink],
  template: `
    <section
      appSection
      tone="paper"
      class="min-h-[calc(100dvh-5rem)]"
      aria-labelledby="terms-heading"
    >
      <div class="mx-auto max-w-2xl py-4">
        <p class="rounded-panel bg-green-soft px-4 py-3 text-sm text-green-ink">
          Draft for review. This is not final legal advice.
        </p>
        <h1 id="terms-heading" class="type-title mt-8 text-balance">Terms and Conditions</h1>
        <div class="mt-6 space-y-5 text-base leading-8 text-muted">
          <p>
            CV Studio is a working product preview. Features may change. Accounts and sessions are
            provided through Clerk when configured.
          </p>
          <p>
            You are responsible for the accuracy of information you enter. Do not add
            qualifications, employers, dates, or achievements you cannot support.
          </p>
          <p>
            CV Studio does not guarantee employment, interviews, or acceptance by any applicant
            tracking system. Document exports and paid plans will be covered here when those
            features ship.
          </p>
          <p>
            These terms will be updated before a public launch and should be reviewed by a qualified
            advisor for your business.
          </p>
        </div>
        <p class="mt-10">
          <a appTextLink routerLink="/">← Back to homepage</a>
        </p>
      </div>
    </section>
  `,
})
export class Terms {}
