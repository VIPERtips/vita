import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ClerkService } from 'ngx-clerk';
import { Button } from '../../shared/ui/button';
import { TextLink } from '../../shared/ui/text-link';
import { finishSocialSignUp, socialPasswordMinimum } from './finish-social';

@Component({
  selector: 'app-sso-continue',
  imports: [RouterLink, Button, TextLink],
  template: `
    <div class="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      @if (loading()) {
        <div class="flex flex-col items-center gap-4" role="status" aria-live="polite">
          <span
            class="size-8 animate-spin rounded-full border-2 border-green-mist border-t-green motion-reduce:animate-none"
            aria-hidden="true"
          ></span>
          <p class="text-base text-navy">Finishing sign-in.</p>
        </div>
      } @else if (needsDetails()) {
        <form class="grid w-full max-w-sm gap-4 text-left" (submit)="save($event)">
          <h1 class="font-display text-3xl text-navy">{{ title() }}</h1>
          <p class="text-sm leading-6 text-muted">{{ intro() }}</p>
          @if (needsFirst()) {
            <label class="grid gap-2 text-sm font-semibold text-navy" for="sso-first-name">
              First name
              <input
                id="sso-first-name"
                class="min-h-12 rounded-control border border-line bg-paper px-4 text-base font-normal text-ink"
                autocomplete="given-name"
                [value]="firstName()"
                (input)="firstName.set(text($event))"
              />
            </label>
          }
          @if (needsLast()) {
            <label class="grid gap-2 text-sm font-semibold text-navy" for="sso-last-name">
              Last name
              <input
                id="sso-last-name"
                class="min-h-12 rounded-control border border-line bg-paper px-4 text-base font-normal text-ink"
                autocomplete="family-name"
                [value]="lastName()"
                (input)="lastName.set(text($event))"
              />
            </label>
          }
          @if (needsPassword()) {
            <label class="grid gap-2 text-sm font-semibold text-navy" for="sso-password">
              Password
              <input
                id="sso-password"
                class="min-h-12 rounded-control border border-line bg-paper px-4 text-base font-normal text-ink"
                type="password"
                autocomplete="new-password"
                [value]="password()"
                (input)="password.set(text($event))"
              />
            </label>
            <label class="grid gap-2 text-sm font-semibold text-navy" for="sso-confirm">
              Confirm password
              <input
                id="sso-confirm"
                class="min-h-12 rounded-control border border-line bg-paper px-4 text-base font-normal text-ink"
                type="password"
                autocomplete="new-password"
                [value]="confirm()"
                (input)="confirm.set(text($event))"
              />
            </label>
            <p class="text-sm text-muted">At least {{ passwordMinimum() }} characters.</p>
          }
          @if (needsLegal()) {
            <label class="flex items-start gap-3 text-sm font-normal text-navy" for="sso-legal">
              <input
                id="sso-legal"
                class="mt-1"
                type="checkbox"
                [checked]="legal()"
                (change)="legal.set(checked($event))"
              />
              <span>
                I agree to the
                <a appTextLink routerLink="/terms">Terms</a>
                and
                <a appTextLink routerLink="/privacy">Privacy Policy</a>.
              </span>
            </label>
          }
          @if (error()) {
            <p class="text-sm text-navy" role="alert">{{ error() }}</p>
          }
          <button appButton class="!rounded-full" type="submit" [disabled]="busy()">Continue</button>
        </form>
      } @else {
        <p class="text-base text-navy">{{ error() }}</p>
        <a appTextLink routerLink="/sign-in">Back to sign in</a>
      }
    </div>
  `,
})
export class SsoContinue {
  private readonly clerk = inject(ClerkService);
  private readonly router = inject(Router);
  private started = false;

  protected readonly loading = signal(true);
  protected readonly needsDetails = signal(false);
  protected readonly needsFirst = signal(false);
  protected readonly needsLast = signal(false);
  protected readonly needsPassword = signal(false);
  protected readonly needsLegal = signal(false);
  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly password = signal('');
  protected readonly confirm = signal('');
  protected readonly legal = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly passwordMinimum = signal(8);

  protected readonly title = () => {
    if (this.needsPassword() && !this.needsFirst() && !this.needsLast()) {
      return 'Choose a password';
    }
    if (this.needsPassword()) {
      return 'Finish your account';
    }
    return 'Your name';
  };

  protected readonly intro = () => {
    if (this.needsPassword() && !this.needsFirst() && !this.needsLast()) {
      return 'Google or LinkedIn did not set a password. Choose one, then we will open your dashboard.';
    }
    if (this.needsPassword()) {
      return 'Add the missing details, then we will open your dashboard.';
    }
    return 'This account did not include a name. Add it, then we will open your dashboard.';
  };

  constructor() {
    effect(() => {
      if (!this.clerk.isLoaded() || this.started) {
        return;
      }
      this.started = true;
      void this.open();
    });
  }

  protected text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    if (this.needsFirst() && !this.firstName().trim()) {
      this.error.set('Add your first name.');
      return;
    }
    if (this.needsLast() && !this.lastName().trim()) {
      this.error.set('Add your last name.');
      return;
    }
    if (this.needsPassword()) {
      if (this.password().length < this.passwordMinimum()) {
        this.error.set(`Use a password of at least ${this.passwordMinimum()} characters.`);
        return;
      }
      if (this.password() !== this.confirm()) {
        this.error.set('Those passwords do not match.');
        return;
      }
    }
    if (this.needsLegal() && !this.legal()) {
      this.error.set('Agree to the Terms and Privacy Policy to continue.');
      return;
    }
    this.busy.set(true);
    this.error.set('');
    const result = await finishSocialSignUp(this.clerk, {
      firstName: this.firstName(),
      lastName: this.lastName(),
      password: this.password(),
      legalAccepted: this.legal(),
    });
    if (result.kind === 'done') {
      await this.router.navigateByUrl('/dashboard');
      return;
    }
    this.busy.set(false);
    this.error.set(result.kind === 'failed' ? result.message : 'That sign-in did not finish. Go back and try again.');
  }

  private async open(): Promise<void> {
    this.passwordMinimum.set(socialPasswordMinimum());
    const result = await finishSocialSignUp(this.clerk);
    if (result.kind === 'done') {
      await this.router.navigateByUrl('/dashboard');
      return;
    }
    if (result.kind === 'needs-details') {
      const missing = new Set(this.clerk.client()?.signUp?.missingFields ?? []);
      this.needsFirst.set(missing.has('first_name'));
      this.needsLast.set(missing.has('last_name'));
      this.needsPassword.set(missing.has('password'));
      this.needsLegal.set(missing.has('legal_accepted'));
      this.needsDetails.set(true);
      this.loading.set(false);
      return;
    }
    this.loading.set(false);
    this.error.set(result.message);
  }
}
