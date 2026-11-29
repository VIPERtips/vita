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
          This page is a draft. It is not finished legal advice.
        </p>
        <div class="mt-10 space-y-5 text-base leading-8 text-muted">
          <p>
            Vita only asks for the details needed to help you build a CV.
          </p>
          <p>
            If you start without an account, what you type stays in this browser for the visit. It
            is not sent to a Vita server.
          </p>
          <p>
            If you create an account, sign-in is handled by Clerk. This page will be updated when
            CVs can be saved to an account.
          </p>
          <p>
            We will not use your CV to train AI unless you have clearly agreed. If other services
            are added, they will be named here.
          </p>
          <p>
            A contact address for privacy questions will be added before launch.
          </p>
        </div>
        <p class="mt-12">
          <a appTextLink routerLink="/">Back to home</a>
        </p>
      </div>
    </div>
  `,
})
export class Privacy {}
