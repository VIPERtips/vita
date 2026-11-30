import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideCheck, LucideEye, LucideEyeOff } from '@lucide/angular';
import { ClerkService, type OAuthStrategy } from 'ngx-clerk';
import { environment } from '../../../environments/environment';
import { Button } from '../../shared/ui/button';
import { TextLink } from '../../shared/ui/text-link';
import { authMessage } from './auth-message';

type AuthMode = 'sign-in' | 'sign-up';
type AuthStep = 'details' | 'code';

interface PasswordRule {
  label: string;
  met: boolean;
}

const minimumPasswordLength = 8;

interface PasswordPolicy {
  min_length?: number;
  require_uppercase?: boolean;
  require_lowercase?: boolean;
  require_numbers?: boolean;
  require_special_char?: boolean;
}

@Component({
  selector: 'app-auth-form',
  imports: [RouterLink, Button, TextLink, LucideEye, LucideEyeOff, LucideCheck],
  template: `
    @if (!configured) {
      <div class="mt-8 space-y-4 rounded-[1.25rem] border border-line bg-paper p-6">
        <p class="text-sm leading-7 text-muted">
          Sign-in is not available until a Clerk publishable key is added to the environment file.
          Restart the app after you add it.
        </p>
        <a appButton class="w-full !rounded-full" routerLink="/start">Build my CV</a>
      </div>
    } @else if (!ready()) {
      <p class="mt-8 text-sm text-muted">Opening the form.</p>
    } @else if (step() === 'code') {
      <form class="mt-8 grid gap-5" (submit)="confirmCode($event)">
        <p class="text-sm leading-7 text-muted">
          We sent a 6-digit code to <span class="font-semibold text-navy">{{ email() }}</span>.
          Enter it to open your account.
        </p>
        <div>
          <label class="mb-2 block text-sm font-semibold text-navy" for="auth-code">Email code</label>
          <input
            id="auth-code"
            [class]="fieldClass"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            placeholder="6-digit code"
            [value]="code()"
            (input)="code.set(text($event))"
          />
          <p class="mt-2 text-sm text-muted">Check your inbox, including spam.</p>
        </div>
        @if (error()) {
          <p class="text-sm leading-6 text-green-ink" role="alert">{{ error() }}</p>
        }
        <button appButton class="mt-1 w-full !rounded-full" type="submit" [disabled]="busy()">
          {{ busy() ? 'Checking the code' : 'Confirm code' }}
        </button>
        <button class="text-sm font-semibold text-green-ink" type="button" (click)="step.set('details')">
          Use a different email
        </button>
      </form>
    } @else {
      <div class="mt-8 grid gap-3">
        <button
          class="inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-line bg-paper px-4 text-sm font-semibold text-navy transition-colors hover:bg-green-soft disabled:opacity-50"
          type="button"
          [disabled]="busy()"
          (click)="social('oauth_google')"
        >
          <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7Z" />
            <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z" />
            <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.8V6.5H1.4a12 12 0 0 0 0 11l4-3.1Z" />
            <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8Z" />
          </svg>
          {{ mode() === 'sign-in' ? 'Sign in with Google' : 'Sign up with Google' }}
        </button>
        <button
          class="inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-line bg-paper px-4 text-sm font-semibold text-navy transition-colors hover:bg-green-soft disabled:opacity-50"
          type="button"
          [disabled]="busy()"
          (click)="social(linkedIn())"
        >
          <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#0A66C2" />
            <path
              fill="#fff"
              d="M7.1 9.6H4.7V19h2.4V9.6ZM5.9 4.8A1.4 1.4 0 1 0 6 7.6a1.4 1.4 0 0 0-.1-2.8ZM19.3 19h-2.4v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19H11V9.6h2.3v1.3h.1c.3-.6 1.1-1.5 2.4-1.5 2.5 0 3 1.7 3 3.8V19Z"
            />
          </svg>
          {{ mode() === 'sign-in' ? 'Sign in with LinkedIn' : 'Sign up with LinkedIn' }}
        </button>
      </div>

      <div class="my-6 flex items-center gap-3">
        <span class="h-px flex-1 bg-line" aria-hidden="true"></span>
        <span class="text-sm text-muted">or use email</span>
        <span class="h-px flex-1 bg-line" aria-hidden="true"></span>
      </div>

      <form class="grid gap-5" (submit)="submit($event)">
        @if (mode() === 'sign-up') {
          <div>
            <label class="mb-2 block text-sm font-semibold text-navy" for="auth-username">Username</label>
            <input
              id="auth-username"
              [class]="fieldClass"
              type="text"
              autocomplete="username"
              placeholder="alexmoyo"
              [value]="username()"
              (input)="username.set(text($event))"
            />
            <p class="mt-2 text-sm leading-6 text-muted">Letters, numbers, or underscores. At least 3 characters.</p>
          </div>
        }

        <div>
          <label class="mb-2 block text-sm font-semibold text-navy" for="auth-email">Email</label>
          <input
            id="auth-email"
            [class]="fieldClass"
            type="email"
            autocomplete="email"
            placeholder="you@email.com"
            [value]="email()"
            (input)="email.set(text($event))"
          />
        </div>

        @if (mode() === 'sign-in' || needsPassword()) {
        <div>
          <label class="mb-2 block text-sm font-semibold text-navy" for="auth-password">Password</label>
          <div class="relative">
            <input
              id="auth-password"
              [class]="passwordClass"
              [type]="showPassword() ? 'text' : 'password'"
              [attr.autocomplete]="mode() === 'sign-in' ? 'current-password' : 'new-password'"
              [attr.placeholder]="mode() === 'sign-in' ? 'Your password' : 'Create a password'"
              [value]="password()"
              (input)="password.set(text($event))"
            />
            <button
              class="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-muted hover:text-navy"
              type="button"
              [attr.aria-pressed]="showPassword()"
              [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              (click)="showPassword.update((value) => !value)"
            >
              @if (showPassword()) {
                <svg lucideEyeOff aria-hidden="true" [size]="18"></svg>
              } @else {
                <svg lucideEye aria-hidden="true" [size]="18"></svg>
              }
            </button>
          </div>
          @if (needsPassword()) {
            <ul class="mt-3 grid gap-2" aria-label="Password requirements">
              @for (rule of rules(); track rule.label) {
                <li class="flex items-center gap-2 text-sm" [class]="rule.met ? 'text-green-ink' : 'text-muted'">
                  <span
                    class="inline-flex size-4 shrink-0 items-center justify-center rounded-full border"
                    [class]="rule.met ? 'border-green bg-green text-white' : 'border-line bg-paper'"
                  >
                    @if (rule.met) {
                      <svg lucideCheck aria-hidden="true" [size]="11"></svg>
                    }
                  </span>
                  {{ rule.label }}
                </li>
              }
            </ul>
          }
        </div>
        }

        @if (needsPassword()) {
          <div>
            <label class="mb-2 block text-sm font-semibold text-navy" for="auth-confirm">Confirm password</label>
            <div class="relative">
              <input
                id="auth-confirm"
                [class]="passwordClass"
                [type]="showConfirm() ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="Repeat the password"
                [value]="confirm()"
                (input)="confirm.set(text($event))"
              />
              <button
                class="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-muted hover:text-navy"
                type="button"
                [attr.aria-pressed]="showConfirm()"
                [attr.aria-label]="showConfirm() ? 'Hide password' : 'Show password'"
                (click)="showConfirm.update((value) => !value)"
              >
                @if (showConfirm()) {
                  <svg lucideEyeOff aria-hidden="true" [size]="18"></svg>
                } @else {
                  <svg lucideEye aria-hidden="true" [size]="18"></svg>
                }
              </button>
            </div>
            @if (confirm()) {
              <p class="mt-2 text-sm" [class]="passwordsMatch() ? 'text-green-ink' : 'text-muted'">
                {{ passwordsMatch() ? 'Passwords match.' : 'Passwords do not match yet.' }}
              </p>
            }
          </div>
        }

        @if (error()) {
          <p class="text-sm leading-6 text-green-ink" role="alert">{{ error() }}</p>
        }

        <button appButton class="mt-1 w-full !rounded-full" type="submit" [disabled]="busy()">
          {{ submitLabel() }}
        </button>
      </form>

      <p class="mt-6 text-sm leading-6 text-muted">
        @if (mode() === 'sign-in') {
          New here?
          <a appTextLink routerLink="/sign-up">Create a free account</a>
        } @else {
          Already have an account?
          <a appTextLink routerLink="/sign-in">Sign in</a>
        }
      </p>
    }
  `,
})
export class AuthForm {
  readonly mode = input.required<AuthMode>();

  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly router = inject(Router);

  protected readonly fieldClass =
    'w-full min-h-12 rounded-control border border-line bg-paper px-4 text-base text-ink placeholder:text-muted focus-visible:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy';
  protected readonly passwordClass = `${this.fieldClass} pr-12`;

  protected readonly configured = Boolean(environment.clerkPublishableKey);
  protected readonly ready = computed(() => this.clerk?.isLoaded() ?? false);
  protected readonly username = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly confirm = signal('');
  protected readonly code = signal('');
  protected readonly showPassword = signal(false);
  protected readonly showConfirm = signal(false);
  protected readonly step = signal<AuthStep>('details');
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  protected readonly rules = computed<PasswordRule[]>(() => {
    const value = this.password();
    const settings = this.passwordSettings();
    const min = minimumPasswordLength;
    const upper = settings?.require_uppercase ?? false;
    const lower = settings?.require_lowercase ?? true;
    const number = settings?.require_numbers ?? true;
    const special = settings?.require_special_char ?? false;
    const list: PasswordRule[] = [
      { label: `At least ${min} characters`, met: value.length >= min },
    ];
    if (upper) {
      list.push({ label: 'One uppercase letter', met: /[A-Z]/.test(value) });
    }
    if (lower) {
      list.push({
        label: upper ? 'One lowercase letter' : 'One letter',
        met: upper ? /[a-z]/.test(value) : /[A-Za-z]/.test(value),
      });
    }
    if (number) {
      list.push({ label: 'One number', met: /\d/.test(value) });
    }
    if (special) {
      list.push({ label: 'One symbol', met: /[^A-Za-z0-9]/.test(value) });
    }
    return list;
  });

  protected readonly passwordsMatch = computed(
    () => this.password().length > 0 && this.password() === this.confirm(),
  );

  protected readonly needsPassword = computed(() => {
    const signUp = this.clerk?.client()?.signUp;
    if (this.mode() !== 'sign-up' || signUp?.status !== 'missing_requirements') {
      return this.mode() === 'sign-up';
    }
    return signUp.missingFields.includes('password');
  });

  protected readonly submitLabel = computed(() => {
    if (this.busy()) {
      return this.mode() === 'sign-in' ? 'Signing in' : 'Creating your account';
    }
    return this.mode() === 'sign-in' ? 'Sign in' : 'Create account';
  });

  protected text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected linkedIn(): OAuthStrategy {
    const social = this.socialSettings();
    if (social?.['oauth_linkedin']?.enabled && !social?.['oauth_linkedin_oidc']?.enabled) {
      return 'oauth_linkedin';
    }
    return 'oauth_linkedin_oidc';
  }

  protected async social(strategy: OAuthStrategy): Promise<void> {
    const client = this.clerk?.client();
    if (!client || this.busy()) {
      return;
    }

    this.busy.set(true);
    this.error.set('');
    try {
      const attempt = this.mode() === 'sign-in' ? client.signIn : client.signUp;
      await attempt.authenticateWithRedirect({
        strategy,
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/dashboard',
      });
    } catch (error) {
      this.error.set(authMessage(error));
      this.busy.set(false);
    }
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.busy()) {
      return;
    }

    const email = this.email().trim();
    const password = this.password();
    if (this.mode() === 'sign-up' && !/^[A-Za-z0-9_]{3,}$/.test(this.username().trim())) {
      this.error.set('Choose a username with at least 3 letters, numbers, or underscores.');
      return;
    }
    if (!email.includes('@')) {
      this.error.set('Enter a valid email address.');
      return;
    }
    if ((this.mode() === 'sign-in' || this.needsPassword()) && !password) {
      this.error.set('Enter your password.');
      return;
    }
    if (this.needsPassword() && this.rules().some((rule) => !rule.met)) {
      this.error.set('The password does not meet every requirement yet.');
      return;
    }
    if (this.needsPassword() && password !== this.confirm()) {
      this.error.set('Those passwords do not match.');
      return;
    }

    const client = this.clerk?.client();
    if (!client) {
      return;
    }

    this.busy.set(true);
    this.error.set('');
    try {
      if (this.mode() === 'sign-in') {
        await this.signIn(client.signIn, email, password);
      } else {
        await this.signUp(client.signUp, this.username().trim().toLowerCase(), email, password);
      }
    } catch (error) {
      this.error.set(authMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  protected async confirmCode(event: Event): Promise<void> {
    event.preventDefault();
    const client = this.clerk?.client();
    const code = this.code().trim();
    if (!client || this.busy()) {
      return;
    }
    if (code.length < 6) {
      this.error.set('Enter the 6-digit code from your email.');
      return;
    }

    this.busy.set(true);
    this.error.set('');
    try {
      const result = await client.signUp.attemptEmailAddressVerification({ code });
      if (result.status === 'complete' && result.createdSessionId) {
        await this.finish(result.createdSessionId);
        return;
      }
      this.error.set('The code was accepted, but the account is not ready yet. Try again.');
    } catch (error) {
      this.error.set(authMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  private async signIn(
    attempt: NonNullable<ReturnType<ClerkService['client']>>['signIn'],
    email: string,
    password: string,
  ): Promise<void> {
    const result = await attempt.create({ strategy: 'password', identifier: email, password });
    if (result.status === 'complete' && result.createdSessionId) {
      await this.finish(result.createdSessionId);
      return;
    }
    this.error.set('This account needs an extra check. Use Google or LinkedIn instead.');
  }

  private async signUp(
    attempt: NonNullable<ReturnType<ClerkService['client']>>['signUp'],
    username: string,
    email: string,
    password: string,
  ): Promise<void> {
    const continuing = attempt.status === 'missing_requirements';
    const result = continuing
      ? await attempt.update({
          username,
          emailAddress: email,
          ...(password ? { password } : {}),
        })
      : await attempt.create({ username, emailAddress: email, password });
    if (result.status === 'complete' && result.createdSessionId) {
      await this.finish(result.createdSessionId);
      return;
    }
    if (result.unverifiedFields.includes('email_address')) {
      await result.prepareEmailAddressVerification({ strategy: 'email_code' });
      this.step.set('code');
      return;
    }
    this.error.set('We could not open the account from these details. Try Google or LinkedIn.');
  }

  private async finish(sessionId: string): Promise<void> {
    await this.clerk?.setActive({ session: sessionId });
    await this.router.navigateByUrl('/dashboard');
  }

  private passwordSettings(): PasswordPolicy | undefined {
    const clerk = this.clerk?.clerk() as
      | { environment?: { userSettings?: { passwordSettings?: PasswordPolicy } } }
      | null
      | undefined;
    return clerk?.environment?.userSettings?.passwordSettings;
  }

  private socialSettings(): Record<string, { enabled?: boolean }> | undefined {
    const clerk = this.clerk?.clerk() as
      | { environment?: { userSettings?: { social?: Record<string, { enabled?: boolean }> } } }
      | null
      | undefined;
    return clerk?.environment?.userSettings?.social;
  }
}
