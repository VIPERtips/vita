import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { ClerkSignUpComponent } from 'ngx-clerk';
import { environment } from '../../../environments/environment';
import { AuthVisual } from '../../shared/ui/auth-visual';
import { Button } from '../../shared/ui/button';
import { clerkAppearance } from '../../shared/ui/clerk-appearance';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-sign-up',
  imports: [ClerkSignUpComponent, AuthVisual, TextLink, RouterLink, Button, LucideArrowRight],
  template: `
    <div class="grid min-h-dvh lg:grid-cols-2">
      <aside class="relative hidden overflow-hidden lg:block">
        <app-auth-visual
          eyebrow="A small step. A new beginning."
          headline="Build once. Bring your best to every opportunity."
          support="Create an account to keep your career profile ready for what’s next."
        />
      </aside>

      <section
        class="relative flex flex-col bg-surface px-5 py-8 sm:px-10 lg:px-14"
        aria-labelledby="sign-up-heading"
      >
        <div class="flex items-center justify-between">
          <a appTextLink routerLink="/">← Back to home</a>
          <a
            appButton
            variant="secondary"
            size="sm"
            routerLink="/start"
            class="!rounded-full"
          >
            Explore first
          </a>
        </div>

        <div class="animate-rise mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <p class="type-kicker text-green-ink">Start keeping your story</p>
          <h1 id="sign-up-heading" class="type-title mt-4 text-balance">
            Your next chapter awaits.
          </h1>
          <p class="mt-4 text-base leading-8 text-muted">
            Use email, Google, or LinkedIn. You can still start a draft without an account.
          </p>

          @if (configured) {
            <div class="clerk-theme mt-8">
              <clerk-sign-up
                [props]="{
                  routing: 'path',
                  path: '/sign-up',
                  signInUrl: '/sign-in',
                  fallbackRedirectUrl: '/account',
                  forceRedirectUrl: '/account',
                  appearance: appearance,
                }"
              />
            </div>
          } @else {
            <div class="mt-8 space-y-4 rounded-[1.25rem] border border-line bg-paper p-6">
              <p class="text-sm leading-7 text-muted">
                Add
                <code class="font-semibold text-navy">NG_APP_CLERK_PUBLISHABLE_KEY</code>
                to
                <code class="font-semibold text-navy">.env</code>
                and restart the server.
              </p>
              <a appButton class="w-full" routerLink="/start">
                Build as a guest
                <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
              </a>
            </div>
          }

          <p class="mt-8 text-sm text-muted">
            Already have an account?
            <a appTextLink routerLink="/sign-in">Sign in</a>
          </p>
        </div>
      </section>
    </div>
  `,
})
export class SignUp {
  protected readonly configured = Boolean(environment.clerkPublishableKey);
  protected readonly appearance = clerkAppearance;
}
