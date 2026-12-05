
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { SessionWithActivitiesResource } from '../../../clerk-types';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/section';

@Component({
  selector: 'app-security-tab',
  imports: [FormsModule, Button],
  template: `
    <div class="mx-auto w-full max-w-4xl space-y-8">

      <section class="overflow-hidden rounded-3xl border border-line bg-white">
        <div class="flex items-start gap-4 border-b border-line px-5 py-5 sm:px-7">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-800">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              class="h-5 w-5"
            >
              <rect x="5" y="10" width="14" height="11" rx="2"/>
              <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
              <path d="M12 14v3"/>
            </svg>
          </div>

          <div class="min-w-0 flex-1">
            <h2 class="text-lg font-semibold text-navy">Password</h2>
            <p class="mt-1 text-sm leading-6 text-muted">
              Use a strong password that you don't use on other websites.
            </p>
          </div>
        </div>

        <div class="p-5 sm:p-7">
          @if (editing()) {
            <form class="max-w-xl space-y-5" (submit)="savePassword($event)">
              @if (account.hasPassword()) {
                <label class="block space-y-2">
                  <span class="text-sm font-medium text-navy">
                    Current password
                  </span>
                  <input
                    [type]="reveal() ? 'text' : 'password'"
                    [ngModel]="current()"
                    (ngModelChange)="current.set($event)"
                    name="current"
                    autocomplete="current-password"
                    required
                    class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                  />
                </label>
              }

              <label class="block space-y-2">
                <span class="text-sm font-medium text-navy">
                  {{ account.hasPassword() ? 'New password' : 'Create password' }}
                </span>
                <input
                  [type]="reveal() ? 'text' : 'password'"
                  [ngModel]="next()"
                  (ngModelChange)="next.set($event)"
                  name="next"
                  autocomplete="new-password"
                  minlength="8"
                  required
                  class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition hover:border-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
                />
                <span class="block text-xs leading-5 text-muted">
                  Use at least 8 characters. A longer, unique password is safer.
                </span>
              </label>

              <div class="flex flex-col gap-3 rounded-2xl border border-line bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <label class="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    [ngModel]="signOutEverywhere()"
                    (ngModelChange)="signOutEverywhere.set($event)"
                    name="signOutEverywhere"
                    class="mt-1 h-4 w-4 cursor-pointer rounded border-line accent-green-700"
                  />
                  <span>
                    <span class="block text-sm font-medium text-navy">
                      Sign out of other devices
                    </span>
                    <span class="mt-1 block text-xs leading-5 text-muted">
                      End other active sessions after changing your password.
                    </span>
                  </span>
                </label>

                <button
                  type="button"
                  class="cursor-pointer self-start rounded-lg px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 sm:self-auto"
                  [attr.aria-pressed]="reveal()"
                  (click)="reveal.set(!reveal())"
                >
                  {{ reveal() ? 'Hide password' : 'Show password' }}
                </button>
              </div>

              @if (message('password'); as text) {
                <div class="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                  <p role="alert" class="text-sm leading-5 text-red-700">
                    {{ text }}
                  </p>
                </div>
              }

              <div class="flex flex-wrap items-center gap-3">
                <button
                  appButton
                  type="submit"
                  class="cursor-pointer"
                  [disabled]="busy() !== null || !next().trim()"
                >
                  {{ busy() === 'password' ? 'Saving password...' : 'Save password' }}
                </button>

                <button
                  type="button"
                  class="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                  [disabled]="busy() !== null"
                  (click)="closePassword()"
                >
                  Cancel
                </button>
              </div>
            </form>
          } @else {
            <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div class="min-w-0 flex-1">
                <p class="text-sm font-medium text-navy">
                  {{ account.hasPassword() ? 'Password is configured' : 'No password configured' }}
                </p>
                <p class="mt-1 text-sm leading-6 text-muted">
                  {{ account.hasPassword()
                    ? 'Your account has a password for sign-in.'
                    : 'You can create a password for another way to sign in.' }}
                </p>
              </div>

              <button
                type="button"
                class="cursor-pointer rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-green-600 hover:bg-green-50 hover:text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                (click)="editing.set(true)"
              >
                {{ account.hasPassword() ? 'Change password' : 'Set password' }}
              </button>
            </div>
          }
        </div>
      </section>

      <section class="overflow-hidden rounded-3xl border border-line bg-white">
        <div class="flex flex-col gap-4 border-b border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div class="flex items-start gap-4">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-navy">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                class="h-5 w-5"
              >
                <rect x="3" y="4" width="18" height="14" rx="2"/>
                <path d="M8 21h8"/>
                <path d="M12 18v3"/>
              </svg>
            </div>

            <div class="min-w-0">
              <h2 class="text-lg font-semibold text-navy">Active devices</h2>
              <p class="mt-1 text-sm leading-6 text-muted">
                Review where your account is signed in.
              </p>
            </div>
          </div>

          @if (others().length > 0 && account.sessions() !== null) {
            <button
              type="button"
              class="cursor-pointer rounded-xl border border-line bg-white px-3 py-2 text-sm font-medium text-navy transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              [disabled]="busy() !== null"
              (click)="signOutOthers()"
            >
              {{ busy() === 'devices-others' ? 'Signing out...' : 'Sign out other devices' }}
            </button>
          }
        </div>

        <div class="p-5 sm:p-7">
          @if (account.sessions() === null) {
            <div class="flex flex-col items-start gap-3 rounded-2xl bg-slate-50 p-5">
              @if (message('devices-load'); as text) {
                <p role="alert" class="text-sm leading-5 text-red-700">
                  {{ text }}
                </p>
                <button
                  type="button"
                  class="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                  [disabled]="busy() !== null"
                  (click)="loadDevices()"
                >
                  Try again
                </button>
              } @else {
                <div class="flex items-center gap-3">
                  <span class="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-green-700"></span>
                  <p class="text-sm text-muted">Loading active devices...</p>
                </div>
              }
            </div>
          } @else if (devices().length === 0) {
            <div class="rounded-2xl bg-slate-50 px-5 py-8 text-center">
              <p class="text-sm font-medium text-navy">No active sessions found</p>
              <p class="mt-1 text-sm text-muted">
                Your active sign-in sessions will appear here.
              </p>
            </div>
          } @else {
            <div class="space-y-3">
              @for (session of devices(); track session.id) {
                <div
                  class="flex flex-col gap-4 rounded-2xl border border-line p-4 transition hover:border-slate-300 sm:flex-row sm:items-start sm:p-5"
                  [class.border-green-200]="session.id === account.currentSessionId()"
                  [class.bg-green-50/40]="session.id === account.currentSessionId()"
                >
                  <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-navy">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      class="h-5 w-5"
                    >
                      <rect x="3" y="4" width="18" height="14" rx="2"/>
                      <path d="M8 21h8"/>
                      <path d="M12 18v3"/>
                    </svg>
                  </div>

                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <p class="text-sm font-semibold text-navy">
                        {{ title(session) }}
                      </p>

                      @if (session.id === account.currentSessionId()) {
                        <span class="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800">
                          Current device
                        </span>
                      }
                    </div>

                    @if (place(session); as where) {
                      <p class="mt-1 text-sm text-muted">{{ where }}</p>
                    }

                    <p class="mt-2 text-xs leading-5 text-muted">
                      Last active {{ seen(session) }}
                    </p>

                    @if (session.latestActivity.ipAddress) {
                      <p class="mt-1 break-all text-xs leading-5 text-muted">
                        IP address: {{ session.latestActivity.ipAddress }}
                      </p>
                    }
                  </div>

                  @if (session.id !== account.currentSessionId()) {
                    <button
                      type="button"
                      class="cursor-pointer self-start rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      [disabled]="busy() !== null"
                      (click)="signOut(session)"
                    >
                      {{ busy() === 'devices-' + session.id ? 'Signing out...' : 'Sign out' }}
                    </button>
                  }
                </div>
              }
            </div>
          }

          @if (message('devices'); as text) {
            <div class="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p role="alert" class="text-sm leading-5 text-red-700">
                {{ text }}
              </p>
            </div>
          }
        </div>
      </section>

      <section class="overflow-hidden rounded-3xl border border-red-200 bg-white">
        <div class="flex items-start gap-4 border-b border-red-100 px-5 py-5 sm:px-7">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              class="h-5 w-5"
            >
              <path d="M4 7h16"/>
              <path d="M10 11v6"/>
              <path d="M14 11v6"/>
              <path d="M5 7l1 14h12l1-14"/>
              <path d="M9 7V4h6v3"/>
            </svg>
          </div>

          <div class="min-w-0 flex-1">
            <h2 class="text-lg font-semibold text-red-800">Delete account</h2>
            <p class="mt-1 text-sm leading-6 text-muted">
              Permanently remove your account and associated access.
            </p>
          </div>
        </div>

        <div class="p-5 sm:p-7">
          @if (confirmingDelete()) {
            <div class="max-w-xl space-y-5">
              <div class="rounded-2xl border border-red-200 bg-red-50 p-4">
                <p class="text-sm font-semibold text-red-800">
                  This action cannot be undone.
                </p>
                <p class="mt-1 text-sm leading-6 text-red-700">
                  Deleting your account permanently removes your account access.
                  Make sure you have saved anything you need.
                </p>
              </div>

              <form class="space-y-4" (submit)="remove($event)">
                <label class="block space-y-2">
                  <span class="text-sm font-medium text-navy">
                    Type <span class="font-semibold text-red-700">delete</span>
                    to confirm
                  </span>
                  <input
                    [ngModel]="phrase()"
                    (ngModelChange)="phrase.set($event)"
                    name="phrase"
                    autocomplete="off"
                    autocapitalize="none"
                    spellcheck="false"
                    required
                    class="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition hover:border-red-300 focus:border-red-600 focus:ring-4 focus:ring-red-600/10"
                  />
                </label>

                @if (message('delete'); as text) {
                  <div class="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                    <p role="alert" class="text-sm leading-5 text-red-700">
                      {{ text }}
                    </p>
                  </div>
                }

                <div class="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    class="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-red-700 px-5 text-sm font-semibold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-600/20 disabled:cursor-not-allowed disabled:opacity-40"
                    [disabled]="busy() !== null || phrase().trim().toLowerCase() !== 'delete'"
                  >
                    {{ busy() === 'delete' ? 'Deleting account...' : 'Delete my account' }}
                  </button>

                  <button
                    type="button"
                    class="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                    [disabled]="busy() !== null"
                    (click)="closeDelete()"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          } @else {
            <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p class="max-w-xl text-sm leading-6 text-muted">
                This permanently deletes your account. You will lose access
                and may not be able to recover your information.
              </p>

              <button
                type="button"
                class="cursor-pointer self-start rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:border-red-400 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:self-auto"
                (click)="confirmingDelete.set(true)"
              >
                Delete account
              </button>
            </div>
          }
        </div>
      </section>
    </div>
  `,
})
export class SecurityTab extends Section implements OnInit {
  protected readonly editing = signal(false);
  protected readonly reveal = signal(false);
  protected readonly current = signal('');
  protected readonly next = signal('');
  protected readonly signOutEverywhere = signal(true);
  protected readonly confirmingDelete = signal(false);
  protected readonly phrase = signal('');

  protected readonly devices = computed(() => {
    const current = this.account.currentSessionId();

    return [...(this.account.sessions() ?? [])].sort(
      (a, b) => Number(b.id === current) - Number(a.id === current),
    );
  });

  protected readonly others = computed(() =>
    this.devices().filter(
      (session) => session.id !== this.account.currentSessionId(),
    ),
  );

  ngOnInit() {
    void this.loadDevices();
  }

  protected loadDevices() {
    return this.run('devices-load', () => this.account.loadSessions());
  }

  protected title(session: SessionWithActivitiesResource) {
    const activity = session.latestActivity;

    const browser = [
      activity.browserName,
      activity.browserVersion?.split('.')[0],
    ]
      .filter(Boolean)
      .join(' ');

    const device =
      activity.deviceType ||
      (activity.isMobile ? 'Mobile device' : '');

    return [browser, device].filter(Boolean).join(' on ') || 'Unknown device';
  }

  protected place(session: SessionWithActivitiesResource) {
    const activity = session.latestActivity;

    return [activity.city, activity.country]
      .filter(Boolean)
      .join(', ');
  }

  protected seen(session: SessionWithActivitiesResource) {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(session.lastActiveAt);
  }

  protected signOut(session: SessionWithActivitiesResource) {
    return this.run(
      `devices-${session.id}`,
      () => this.account.revokeSession(session),
      'Device signed out',
    );
  }

  protected signOutOthers() {
    return this.run(
      'devices-others',
      () => this.account.revokeOthers(),
      'Other devices signed out',
    );
  }

  protected closePassword() {
    this.editing.set(false);
    this.current.set('');
    this.next.set('');
    this.reveal.set(false);
    this.error.set(null);
  }

  protected async savePassword(event: Event) {
    event.preventDefault();

    const current = this.current();
    const next = this.next();
    const hadPassword = this.account.hasPassword();
    const signOutEverywhere = this.signOutEverywhere();

    if (!next.trim()) {
      this.error.set({
        row: 'password',
        text: 'Enter a new password before saving.',
      });
      return;
    }

    if (hadPassword && !current) {
      this.error.set({
        row: 'password',
        text: 'Enter your current password.',
      });
      return;
    }

    const { error } = await this.run(
      'password',
      () =>
        this.account.changePassword(
          hadPassword ? current : undefined,
          next,
          signOutEverywhere,
        ),
      hadPassword ? 'Password changed' : 'Password set',
    );

    if (error) return;

    this.closePassword();

    if (signOutEverywhere) {
      void this.loadDevices();
    }
  }

  protected closeDelete() {
    this.confirmingDelete.set(false);
    this.phrase.set('');
    this.error.set(null);
  }

  protected async remove(event: Event) {
    event.preventDefault();

    if (this.phrase().trim().toLowerCase() !== 'delete') {
      this.error.set({
        row: 'delete',
        text: 'Type delete exactly as shown to confirm.',
      });
      return;
    }

    await this.run(
      'delete',
      () => this.account.deleteAccount(),
    );
  }
}
