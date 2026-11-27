import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClerkSignUpComponent } from 'ngx-clerk';
import { environment } from '../../../environments/environment';
import { Section } from '../../shared/ui/section';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-sign-up',
  imports: [ClerkSignUpComponent, Section, TextLink, RouterLink],
  template: `
    <section
      appSection
      tone="surface"
      class="min-h-[calc(100dvh-5rem)]"
      aria-labelledby="sign-up-heading"
    >
      <div class="mx-auto flex max-w-md flex-col items-center py-6">
        <h1 id="sign-up-heading" class="type-title text-center text-balance">
          Create your account
        </h1>
        <p class="mt-3 text-center text-sm leading-7 text-muted">
          Use email, or continue with Google or LinkedIn once those connections are turned on in
          Clerk.
        </p>

        @if (configured) {
          <div class="mt-8 w-full">
            <clerk-sign-up
              [props]="{
                routing: 'path',
                path: '/sign-up',
                signInUrl: '/sign-in',
                fallbackRedirectUrl: '/account',
                forceRedirectUrl: '/account',
              }"
            />
          </div>
        } @else {
          <p
            class="mt-8 rounded-panel border border-line bg-paper p-5 text-sm leading-7 text-muted"
          >
            Clerk is not configured yet. Add
            <code class="font-semibold text-navy">NG_APP_CLERK_PUBLISHABLE_KEY</code>
            to your
            <code class="font-semibold text-navy">.env</code>
            file, then restart the dev server.
          </p>
        }

        <p class="mt-8">
          <a appTextLink routerLink="/">← Back to homepage</a>
        </p>
      </div>
    </section>
  `,
})
export class SignUp {
  protected readonly configured = Boolean(environment.clerkPublishableKey);
}
