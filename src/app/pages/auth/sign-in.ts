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
          eyebrow="Your next chapter starts here"
          headline="A career worth putting on paper."
          support="One profile. Every opportunity. Sign in to keep your story with you."
        />
      </aside>

      <section
        class="relative flex flex-col bg-surface px-5 py-8 sm:px-10 lg:px-14"
        aria-labelledby="sign-in-heading"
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
          <p class="type-kicker text-green-ink">Let’s pick up your story</p>
          <h1 id="sign-in-heading" class="type-title mt-4 text-balance">Good to have you back.</h1>
          <p class="mt-4 text-base leading-8 text-muted">
            Your profile, documents, and next opportunity — all in one place.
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
            New to CV Studio?
            <a appTextLink routerLink="/sign-up">Get started free</a>
          </p>

          <div class="mt-8 flex items-start gap-3 rounded-[1rem] bg-green-soft/80 px-4 py-3 text-sm leading-6 text-green-ink">
            <span class="mt-0.5 font-semibold">Tip</span>
            <span>
              Prefer to look around first? You can
              <a appTextLink routerLink="/start">start a draft without an account</a>.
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
