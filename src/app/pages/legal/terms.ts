import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-terms',
  imports: [TextLink, RouterLink],
  template: `
    <div class="relative min-h-[calc(100dvh-5rem)] overflow-hidden">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_70%)]"
      ></div>
      <div class="relative mx-auto max-w-2xl px-5 py-16 sm:px-10">
        <p class="type-kicker text-green-ink">Legal</p>
        <h1 id="terms-heading" class="type-title mt-4 text-balance">Terms and Conditions</h1>
        <p class="mt-6 rounded-[1rem] border border-green/20 bg-green-soft/80 px-5 py-4 text-sm leading-7 text-green-ink">
          Draft for review. This is not final legal advice.
        </p>
        <div class="mt-10 space-y-5 text-base leading-8 text-muted">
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
        <p class="mt-12">
          <a appTextLink routerLink="/">← Back to homepage</a>
        </p>
      </div>
    </div>
  `,
})
export class Terms {}
