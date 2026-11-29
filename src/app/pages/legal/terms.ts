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
          This page is a draft. It is not finished legal advice.
        </p>
        <div class="mt-10 space-y-5 text-base leading-8 text-muted">
          <p>
            Vita is a preview. Features can change. When sign-in is available, accounts are handled
            by Clerk.
          </p>
          <p>
            You are responsible for what you write. Only include jobs, dates, and qualifications
            you can support.
          </p>
          <p>
            Vita does not promise you a job, an interview, or that every employer system will
            accept the file.
          </p>
          <p>
            Downloads and paid plans will be described here when they exist. The prices you see now
            are proposals, and no payment is taken.
          </p>
          <p>
            These terms will be reviewed before a public launch.
          </p>
        </div>
        <p class="mt-12">
          <a appTextLink routerLink="/">Back to home</a>
        </p>
      </div>
    </div>
  `,
})
export class Terms {}
