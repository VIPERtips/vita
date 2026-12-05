
import { Component, computed, signal } from '@angular/core';
import type {
  EmailAddressResource,
  ExternalAccountResource,
  OAuthStrategy,
} from '../../../clerk-types';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/section';
import { PROVIDERS } from '../../../service/account.service';

type Editing = 'name' | 'username' | 'email' | null;

@Component({
  selector: 'app-profile-tab',
  imports: [Button],
  template: `
    <div class="mx-auto w-full max-w-4xl space-y-8">

      <section class="overflow-hidden rounded-3xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <div class="flex items-center justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold text-navy">Personal profile</h2>
              <p class="mt-1 text-sm text-muted">
                These details identify your account.
              </p>
            </div>

            @if (editing() !== 'name') {
              <button
                type="button"
                class="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                (click)="edit('name')"
              >
                Edit profile
              </button>
            }
          </div>
        </div>

        <div class="p-5 sm:p-7">
          @if (editing() === 'name') {
            <form
              class="space-y-6"
              (submit)="saveName($event, first.value, last.value)"
            >
              <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
                  @if (account.user()?.imageUrl; as imageUrl) {
                    <img
                      [src]="imageUrl"
                      alt="Profile photo"
                      class="h-full w-full object-cover"
                    />
                  } @else {
                    <span class="text-xl font-semibold text-navy">
                      {{ initials() }}
                    </span>
                  }
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <input
                    #file
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    class="sr-only"
                    (change)="pickPhoto(file)"
                  />

                  <button
                    appButton
                    type="button"
                    variant="secondary"
                    class="cursor-pointer"
                    [disabled]="busy() !== null"
                    (click)="file.click()"
                  >
                    {{ busy() === 'profile-photo' ? 'Uploading...' : 'Change photo' }}
                  </button>

                  @if (account.user()?.hasImage) {
                    <button
                      type="button"
                      class="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      [disabled]="busy() !== null"
                      (click)="removePhoto()"
                    >
                      Remove photo
                    </button>
                  }
                </div>
              </div>

              <p class="text-xs leading-5 text-muted">
                Use a square image. Maximum file size is 10 MB.
              </p>

              <div class="grid gap-4 sm:grid-cols-2">
                <label class="space-y-2">
                  <span class="block text-sm font-medium text-navy">
                    First name
                  </span>
                  <input
                    #first
                    name="firstName"
                    autocomplete="given-name"
                    [value]="account.user()?.firstName ?? ''"
                    class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition placeholder:text-muted hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                  />
                </label>

                <label class="space-y-2">
                  <span class="block text-sm font-medium text-navy">
                    Last name
                  </span>
                  <input
                    #last
                    name="lastName"
                    autocomplete="family-name"
                    [value]="account.user()?.lastName ?? ''"
                    class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition placeholder:text-muted hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                  />
                </label>
              </div>

              @if (message('profile'); as text) {
                <p role="alert" class="text-sm text-red-700">{{ text }}</p>
              }

              <div class="flex flex-wrap items-center gap-3">
                <button
                  appButton
                  type="submit"
                  class="cursor-pointer"
                  [disabled]="busy() !== null"
                >
                  {{ busy() === 'profile-name' ? 'Saving...' : 'Save changes' }}
                </button>

                <button
                  type="button"
                  class="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                  [disabled]="busy() !== null"
                  (click)="cancel()"
                >
                  Cancel
                </button>
              </div>
            </form>
          } @else {
            <div class="flex items-center gap-4">
              <div class="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-paper ring-1 ring-line">
                @if (account.user()?.imageUrl; as imageUrl) {
                  <img
                    [src]="imageUrl"
                    alt="Profile photo"
                    class="h-full w-full object-cover"
                  />
                } @else {
                  <span class="text-lg font-semibold text-navy">
                    {{ initials() }}
                  </span>
                }
              </div>

              <div class="min-w-0 flex-1">
                <p class="truncate text-base font-semibold text-navy">
                  {{ account.user()?.fullName || 'Your profile' }}
                </p>
                <p class="mt-1 truncate text-sm text-muted">
                  {{ primaryEmail() || 'No primary email' }}
                </p>
              </div>
            </div>
          }
        </div>
      </section>

      <section class="overflow-hidden rounded-3xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <h2 class="text-lg font-semibold text-navy">Username</h2>
          <p class="mt-1 text-sm text-muted">
            Your username may be used as a sign-in identifier.
          </p>
        </div>

        <div class="p-5 sm:p-7">
          @if (editing() === 'username') {
            <form
              class="max-w-xl space-y-5"
              (submit)="saveUsername($event, username.value)"
            >
              <label class="block space-y-2">
                <span class="text-sm font-medium text-navy">Username</span>
                <input
                  #username
                  name="username"
                  autocomplete="username"
                  autocapitalize="none"
                  spellcheck="false"
                  [value]="account.user()?.username ?? ''"
                  class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                />
              </label>

              @if (message('username'); as text) {
                <p role="alert" class="text-sm text-red-700">{{ text }}</p>
              }

              <div class="flex flex-wrap items-center gap-3">
                <button
                  appButton
                  type="submit"
                  class="cursor-pointer"
                  [disabled]="busy() !== null"
                >
                  {{ busy() === 'username' ? 'Saving...' : 'Save username' }}
                </button>

                <button
                  type="button"
                  class="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-navy"
                  (click)="cancel()"
                >
                  Cancel
                </button>
              </div>
            </form>
          } @else {
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div class="min-w-0 flex-1">
                <p class="text-sm font-medium text-navy">
                  {{ account.user()?.username || 'No username set' }}
                </p>
              </div>

              <button
                type="button"
                class="cursor-pointer self-start rounded-xl px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 sm:self-auto"
                (click)="edit('username')"
              >
                {{ account.user()?.username ? 'Change username' : 'Set username' }}
              </button>
            </div>
          }
        </div>
      </section>

      <section class="overflow-hidden rounded-3xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold text-navy">Email addresses</h2>
              <p class="mt-1 text-sm text-muted">
                Manage the email addresses connected to your account.
              </p>
            </div>

            @if (editing() !== 'email') {
              <button
                type="button"
                class="cursor-pointer rounded-xl bg-green-50 px-3 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                (click)="edit('email')"
              >
                Add email
              </button>
            }
          </div>
        </div>

        <div class="divide-y divide-line px-5 sm:px-7">
          @for (email of account.emails(); track email.id) {
            <div class="flex flex-col gap-3 py-5 sm:flex-row sm:items-center">
              <div class="min-w-0 flex-1">
                <p class="break-all text-sm font-medium text-navy">
                  {{ email.emailAddress }}
                </p>

                <div class="mt-2 flex flex-wrap items-center gap-2">
                  @if (email.id === account.primaryEmailId()) {
                    <span class="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-800">
                      Primary
                    </span>
                  }

                  @if (email.verification.status === 'verified') {
                    <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      Verified
                    </span>
                  } @else {
                    <span class="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                      Verification required
                    </span>
                  }
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                @if (email.verification.status !== 'verified') {
                  <button
                    type="button"
                    class="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                    [disabled]="busy() !== null"
                    (click)="startVerify(email)"
                  >
                    Verify email
                  </button>
                } @else if (email.id !== account.primaryEmailId()) {
                  <button
                    type="button"
                    class="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                    [disabled]="busy() !== null"
                    (click)="makePrimary(email)"
                  >
                    Make primary
                  </button>
                }

                @if (email.id !== account.primaryEmailId()) {
                  <button
                    type="button"
                    class="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                    [disabled]="busy() !== null"
                    (click)="removeEmail(email)"
                  >
                    Remove
                  </button>
                }
              </div>
            </div>
          }

          @if (account.emails().length === 0) {
            <div class="py-8 text-center">
              <p class="text-sm font-medium text-navy">No email addresses found</p>
              <p class="mt-1 text-sm text-muted">
                Add an email address to keep your account accessible.
              </p>
            </div>
          }
        </div>

        @if (editing() === 'email') {
          <div class="border-t border-line bg-slate-50/70 p-5 sm:p-7">
            @if (pending(); as target) {
              <div class="mx-auto max-w-lg">
                <div class="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-800">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    class="h-6 w-6"
                    stroke="currentColor"
                    stroke-width="1.7"
                  >
                    <path d="M4 6.5h16v11H4z"/>
                    <path d="m4.5 7 7.5 6 7.5-6"/>
                  </svg>
                </div>

                <h3 class="text-lg font-semibold text-navy">
                  Check your email
                </h3>
                <p class="mt-2 text-sm leading-6 text-muted">
                  We sent a verification code to
                  <span class="font-medium text-navy">{{ target.emailAddress }}</span>.
                  Enter the code to confirm this address.
                </p>

                <form
                  class="mt-6 space-y-4"
                  (submit)="verify($event, code.value)"
                >
                  <label class="block space-y-2">
                    <span class="text-sm font-medium text-navy">
                      Verification code
                    </span>
                    <input
                      #code
                      name="verificationCode"
                      type="text"
                      inputmode="numeric"
                      autocomplete="one-time-code"
                      maxlength="8"
                      placeholder="Enter code"
                      class="w-full rounded-xl border border-line bg-white px-4 py-3 text-base tracking-[0.2em] text-navy outline-none transition placeholder:tracking-normal placeholder:text-muted hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                    />
                  </label>

                  @if (message('email'); as text) {
                    <p role="alert" class="text-sm text-red-700">{{ text }}</p>
                  }

                  <div class="flex flex-wrap items-center gap-3">
                    <button
                      appButton
                      type="submit"
                      class="cursor-pointer"
                      [disabled]="busy() !== null"
                    >
                      {{ busy() === 'email-code' ? 'Verifying...' : 'Verify email' }}
                    </button>

                    <button
                      type="button"
                      class="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                      [disabled]="busy() !== null"
                      (click)="resend(target)"
                    >
                      Resend code
                    </button>

                    <button
                      type="button"
                      class="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-slate-200"
                      [disabled]="busy() !== null"
                      (click)="cancel()"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            } @else {
              <div class="mx-auto max-w-lg">
                <h3 class="text-lg font-semibold text-navy">
                  Add an email address
                </h3>
                <p class="mt-2 text-sm leading-6 text-muted">
                  A verification code will be sent to the address you enter.
                </p>

                <form
                  class="mt-6 space-y-4"
                  (submit)="sendEmail($event, address.value)"
                >
                  <label class="block space-y-2">
                    <span class="text-sm font-medium text-navy">
                      Email address
                    </span>
                    <input
                      #address
                      name="email"
                      type="email"
                      autocomplete="email"
                      required
                      placeholder="you@example.com"
                      class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition placeholder:text-muted hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                    />
                  </label>

                  @if (message('email'); as text) {
                    <p role="alert" class="text-sm text-red-700">{{ text }}</p>
                  }

                  <div class="flex flex-wrap items-center gap-3">
                    <button
                      appButton
                      type="submit"
                      class="cursor-pointer"
                      [disabled]="busy() !== null"
                    >
                      {{ busy() === 'email-add' ? 'Sending code...' : 'Send verification code' }}
                    </button>

                    <button
                      type="button"
                      class="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-slate-200"
                      [disabled]="busy() !== null"
                      (click)="cancel()"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            }
          </div>
        } @else if (message('email'); as text) {
          <div class="border-t border-line px-5 py-4 sm:px-7">
            <p role="alert" class="text-sm text-red-700">{{ text }}</p>
          </div>
        }
      </section>

      <section class="overflow-hidden rounded-3xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <h2 class="text-lg font-semibold text-navy">Connected accounts</h2>
          <p class="mt-1 text-sm text-muted">
            Connect a provider for another way to sign in.
          </p>
        </div>

        <div class="divide-y divide-line px-5 sm:px-7">
          @for (item of connections(); track item.provider) {
            <div class="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-paper text-sm font-semibold text-navy ring-1 ring-line">
                {{ item.label[0] }}
              </div>

              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold text-navy">{{ item.label }}</p>
                <p class="mt-1 truncate text-sm text-muted">
                  {{ item.linked ? item.linked.emailAddress : 'Not connected' }}
                </p>
              </div>

              @if (item.linked) {
                @if (confirming() === item.provider) {
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-sm text-muted">Disconnect this account?</span>
                    <button
                      type="button"
                      class="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-slate-100"
                      (click)="confirming.set(null)"
                    >
                      Keep
                    </button>
                    <button
                      type="button"
                      class="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                      [disabled]="busy() !== null"
                      (click)="disconnect(item.linked, item.provider)"
                    >
                      Disconnect
                    </button>
                  </div>
                } @else {
                  <button
                    type="button"
                    class="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                    [disabled]="busy() !== null"
                    (click)="confirming.set(item.provider)"
                  >
                    Disconnect
                  </button>
                }
              } @else {
                <button
                  appButton
                  type="button"
                  variant="secondary"
                  class="cursor-pointer"
                  [disabled]="busy() !== null"
                  (click)="connect(item.provider, item.strategy)"
                >
                  {{ busy() === 'connect-' + item.provider ? 'Opening...' : 'Connect ' + item.label }}
                </button>
              }
            </div>
          }
        </div>

        @if (message('connect'); as text) {
          <div class="border-t border-line px-5 py-4 sm:px-7">
            <p role="alert" class="text-sm text-red-700">{{ text }}</p>
          </div>
        }
      </section>
    </div>
  `,
})
export class ProfileTab extends Section {
  protected readonly editing = signal<Editing>(null);
  protected readonly pending = signal<EmailAddressResource | null>(null);
  protected readonly confirming = signal<string | null>(null);

  protected readonly connections = computed(() =>
    PROVIDERS.map((provider) => ({
      ...provider,
      linked: this.account.accounts().find(
        (account) => account.provider === provider.provider,
      ),
    })),
  );

  protected readonly initials = computed(() => {
    const user = this.account.user();
    const first = user?.firstName?.trim().charAt(0) ?? '';
    const last = user?.lastName?.trim().charAt(0) ?? '';
    return (first + last).toUpperCase() || 'U';
  });

  protected readonly primaryEmail = computed(
    () => this.account.emails().find(
      (email) => email.id === this.account.primaryEmailId(),
    )?.emailAddress ?? '',
  );

  protected edit(target: Editing) {
    this.error.set(null);
    this.editing.set(target);
  }

  protected cancel() {
    this.editing.set(null);
    this.pending.set(null);
    this.error.set(null);
  }

  protected async saveName(event: Event, first: string, last: string) {
    event.preventDefault();

    const { error } = await this.run(
      'profile-name',
      () => this.account.updateName(first.trim(), last.trim()),
      'Profile updated',
    );

    if (!error) this.editing.set(null);
  }

  protected async pickPhoto(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = '';

    if (!file) return;

    if (
      !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      this.error.set({
        row: 'profile',
        text: 'Choose a JPG, PNG or WebP image smaller than 10 MB.',
      });
      return;
    }

    await this.run(
      'profile-photo',
      () => this.account.setPhoto(file),
      'Photo updated',
    );
  }

  protected removePhoto() {
    return this.run(
      'profile-photo',
      () => this.account.setPhoto(null),
      'Photo removed',
    );
  }

  protected async saveUsername(event: Event, value: string) {
    event.preventDefault();

    const username = value.trim();

    if (!username) {
      this.error.set({
        row: 'username',
        text: 'Enter a username before saving.',
      });
      return;
    }

    const { error } = await this.run(
      'username',
      () => this.account.updateUsername(username),
      'Username updated',
    );

    if (!error) this.editing.set(null);
  }

  protected async sendEmail(event: Event, email: string) {
    event.preventDefault();

    const address = email.trim().toLowerCase();

    if (!address) return;

    const { value, error } = await this.run(
      'email-add',
      () => this.account.addEmail(address),
      'Verification code sent',
    );

    if (!error && value) {
      this.pending.set(value);
    }
  }

  protected async startVerify(address: EmailAddressResource) {
    const { error } = await this.run(
      'email-add',
      () => this.account.sendCode(address),
      'Verification code sent',
    );

    if (!error) {
      this.pending.set(address);
      this.editing.set('email');
    }
  }

  protected async verify(event: Event, code: string) {
    event.preventDefault();

    const target = this.pending();
    const value = code.trim();

    if (!target || !value) {
      this.error.set({
        row: 'email',
        text: 'Enter the verification code from your email.',
      });
      return;
    }

    const { error } = await this.run(
      'email-code',
      () => this.account.verifyEmail(target, value),
      'Email address verified',
    );

    if (!error) this.cancel();
  }

  protected resend(address: EmailAddressResource) {
    return this.run(
      'email-code',
      () => this.account.sendCode(address),
      'A new verification code has been sent',
    );
  }

  protected makePrimary(address: EmailAddressResource) {
    return this.run(
      `email-${address.id}`,
      () => this.account.makePrimary(address),
      'Primary email updated',
    );
  }

  protected removeEmail(address: EmailAddressResource) {
    return this.run(
      `email-${address.id}`,
      () => this.account.removeEmail(address),
      'Email address removed',
    );
  }

  protected connect(provider: string, strategy: OAuthStrategy) {
    return this.run(
      `connect-${provider}`,
      () => this.account.connect(strategy),
    );
  }

  protected async disconnect(
    linked: ExternalAccountResource,
    provider: string,
  ) {
    await this.run(
      `connect-${provider}`,
      () => linked.destroy(),
      'Connected account removed',
    );

    this.confirming.set(null);
  }
}
