import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { ClerkSignInComponent } from 'ngx-clerk';
import { environment } from '../../../environments/environment';
import { AuthVisual } from '../../shared/ui/auth-visual';
import { Button } from '../../shared/ui/button';
import { clerkAppearance } from '../../shared/ui/clerk-appearance';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-sign-in',
  imports: [ClerkSignInComponent, AuthVisual, TextLink, RouterLink, Button, LucideArrowRight],
  template: `
    <div class="grid min-h-dvh lg:grid-cols-2">
      <aside class="relative hidden overflow-hidden lg:block">
        <app-auth-visual
          eyebrow="Welcome back"
          headline="Your account is here when you return."
          support="Sign in with the details you used before. Your CV is not stored in the account yet."
        />
      </aside>

      <section
        class="relative flex flex-col bg-surface px-5 py-8 sm:px-10 lg:px-14"
        aria-labelledby="sign-in-heading"
      >
        <div class="flex items-center justify-between">
          <a appTextLink routerLink="/">Back to home</a>
          <a
            appButton
            variant="secondary"
            size="sm"
            routerLink="/start"
            class="!rounded-full"
          >
            Try without an account
          </a>
        </div>

        <div class="animate-rise mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <p class="type-kicker text-green-ink">Sign in</p>
          <h1 id="sign-in-heading" class="type-title mt-4 text-balance">Welcome back.</h1>
          <p class="mt-4 text-base leading-8 text-muted">
            Use your email, Google, or LinkedIn. If you only want to try a CV, start without an account.
          </p>

          @if (configured) {
            <div class="clerk-theme mt-8">
              <clerk-sign-in
                [props]="{
                  routing: 'path',
                  path: '/sign-in',
                  signUpUrl: '/sign-up',
                  fallbackRedirectUrl: '/account',
                  forceRedirectUrl: '/account',
                  appearance: appearance,
                }"
              />
            </div>
          } @else {
            <div class="mt-8 space-y-4 rounded-[1.25rem] border border-line bg-paper p-6">
              <p class="text-sm leading-7 text-muted">
                Sign-in is not available until a Clerk publishable key is added to the environment
                file. Restart the app after you add it. You can still build a CV without an account.
              </p>
              <a appButton class="w-full" routerLink="/start">
                Build my CV
                <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
              </a>
            </div>
          }

          <p class="mt-8 text-sm text-muted">
            New here?
            <a appTextLink routerLink="/sign-up">Create a free account</a>
          </p>

          <div class="mt-8 flex items-start gap-3 rounded-[1rem] bg-green-soft/80 px-4 py-3 text-sm leading-6 text-green-ink">
            <span class="mt-0.5 font-semibold">Tip</span>
            <span>
              You can
              <a appTextLink routerLink="/start">build a CV without an account</a>.
              Those details stay in this browser for the visit.
            </span>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class SignIn {
  protected readonly configured = Boolean(environment.clerkPublishableKey);
  protected readonly appearance = clerkAppearance;
}
