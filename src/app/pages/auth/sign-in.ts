import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthVisual } from '../../shared/ui/auth-visual';
import { Button } from '../../shared/ui/button';
import { TextLink } from '../../shared/ui/text-link';
import { AuthForm } from './auth-form';

@Component({
  selector: 'app-sign-in',
  imports: [AuthVisual, TextLink, RouterLink, Button, AuthForm],
  template: `
    <div class="grid min-h-dvh lg:grid-cols-2">
      <aside class="relative hidden overflow-hidden lg:block">
        <app-auth-visual
          eyebrow="Welcome back"
          headline="Your account is here when you return."
          support="Sign in with the email or social login you used before."
        />
      </aside>

      <section
        class="relative flex flex-col bg-surface px-5 py-8 sm:px-10 lg:px-14"
        aria-labelledby="sign-in-heading"
      >
        <div class="flex items-center justify-between">
          <a appTextLink routerLink="/">Back to home</a>
          <a appButton variant="secondary" size="sm" routerLink="/start" class="!rounded-full">
            Try without an account
          </a>
        </div>

        <div class="animate-rise mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <p class="type-kicker text-green-ink">Sign in</p>
          <h1 id="sign-in-heading" class="type-title mt-4 text-balance">Welcome back.</h1>
          <p class="mt-4 text-base leading-8 text-muted">
            Use Google, LinkedIn, or the email on your account.
          </p>
          <app-auth-form mode="sign-in" />
        </div>
      </section>
    </div>
  `,
})
export class SignIn {}
