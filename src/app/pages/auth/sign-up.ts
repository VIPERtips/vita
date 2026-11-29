import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthVisual } from '../../shared/ui/auth-visual';
import { Button } from '../../shared/ui/button';
import { TextLink } from '../../shared/ui/text-link';
import { AuthForm } from './auth-form';

@Component({
  selector: 'app-sign-up',
  imports: [AuthVisual, TextLink, RouterLink, Button, AuthForm],
  template: `
    <div class="grid min-h-dvh lg:grid-cols-2">
      <aside class="relative hidden overflow-hidden lg:block">
        <app-auth-visual
          eyebrow="Create an account"
          headline="Come back to your details later."
          support="An account is how you sign in. You can start a CV today without one."
        />
      </aside>

      <section
        class="relative flex flex-col bg-surface px-5 py-8 sm:px-10 lg:px-14"
        aria-labelledby="sign-up-heading"
      >
        <div class="flex items-center justify-between">
          <a appTextLink routerLink="/">Back to home</a>
          <a appButton variant="secondary" size="sm" routerLink="/start" class="!rounded-full">
            Try without an account
          </a>
        </div>

        <div class="animate-rise mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <p class="type-kicker text-green-ink">Get started</p>
          <h1 id="sign-up-heading" class="type-title mt-4 text-balance">Create your free account.</h1>
          <p class="mt-4 text-base leading-8 text-muted">
            Pick a username, then add the email and password for this account. This does not start a payment.
          </p>
          <app-auth-form mode="sign-up" />
        </div>
      </section>
    </div>
  `,
})
export class SignUp {}
