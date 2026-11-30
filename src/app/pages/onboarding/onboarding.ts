import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LucideCheck } from '@lucide/angular';
import { ClerkService } from 'ngx-clerk';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import {
  displayName,
  profileNudge,
  profileProgress,
  situations,
  type CareerProfile,
} from '../../shared/profile/career-profile';
import { ProfileStore } from '../../shared/profile/profile-store';
import { Button } from '../../shared/ui/button';
import { CvImportGate } from '../../shared/ui/cv-import';
import { Control, Field } from '../../shared/ui/field';

@Component({
  selector: 'app-onboarding',
  imports: [WorkspaceShell, Button, Field, Control, LucideCheck],
  template: `
    <app-workspace-shell crumb="Career profile" [name]="name()" [imageUrl]="avatarUrl()">
      @if (!ready()) {
        <p class="text-base text-navy">Getting your details.</p>
      } @else {
        <form (submit)="save($event)">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div class="max-w-xl">
              <h1 class="font-display text-3xl text-navy sm:text-4xl">Your career, in one place.</h1>
              <p class="mt-2 text-base text-muted">
                A source of truth for every application. Nothing invented. All you.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <button
                class="min-h-11 px-2 text-sm font-semibold text-muted underline-offset-4 hover:text-navy hover:underline"
                type="button"
                [disabled]="busy()"
                (click)="skip()"
              >
                I'll finish this later
              </button>
              <button class="!rounded-full" appButton type="button" variant="secondary" (click)="importer.open.set(true)">
                Import a PDF
              </button>
              <button class="!rounded-full" appButton type="submit" [disabled]="busy()">Save profile</button>
            </div>
          </div>

          <p class="mt-3 max-w-2xl text-sm leading-6 text-muted">{{ lead() }}</p>

          <div class="mt-5 max-w-xl">
            <div class="flex items-center justify-between gap-3 text-sm font-semibold text-navy">
              <span>Profile progress</span>
              <span>{{ progress() }}%</span>
            </div>
            <div
              class="mt-2 h-2 overflow-hidden rounded-full bg-green-mist"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax="100"
              [attr.aria-valuenow]="progress()"
              [attr.aria-label]="'Profile progress, ' + progress() + ' percent'"
            >
              <div class="h-full rounded-full bg-green" [style.width.%]="progress()"></div>
            </div>
            <p class="mt-2 text-sm leading-6 text-muted" aria-live="polite">{{ nudge() }}</p>
          </div>

          @if (error()) {
            <p class="mt-4 text-sm text-navy" role="alert">{{ error() }}</p>
          }

          <div class="mt-6 grid items-start gap-4 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <nav class="grid gap-1" aria-label="Profile sections">
              @for (section of sections(); track section.id) {
                <a
                  class="inline-flex min-h-10 items-center justify-between gap-2 rounded-xl px-3 text-sm font-semibold text-navy no-underline hover:bg-paper"
                  [href]="'#' + section.id"
                >
                  {{ section.label }}
                  @if (section.done) {
                    <svg lucideCheck class="text-green" aria-hidden="true" [size]="14"></svg>
                  }
                </a>
              }
            </nav>

            <div class="grid gap-4">
              <section id="personal-details" class="scroll-mt-6 rounded-[1.5rem] border border-line bg-paper p-5">
                <h2 class="font-semibold text-navy">Personal details</h2>
                <p class="mt-1 text-sm text-muted">Change anything that came from your sign-in account.</p>
                <div class="mt-4 grid gap-4 sm:grid-cols-2">
                  <app-field label="First name" controlId="profile-first-name" hint="Required to save. You can still skip.">
                    <input
                      id="profile-first-name"
                      appControl
                      autocomplete="given-name"
                      placeholder="Your first name"
                      [value]="firstName()"
                      (input)="firstName.set(text($event))"
                    />
                  </app-field>
                  <app-field label="Last name" controlId="profile-last-name" hint="With your first name, this is about 30%.">
                    <input
                      id="profile-last-name"
                      appControl
                      autocomplete="family-name"
                      placeholder="Your last name"
                      [value]="lastName()"
                      (input)="lastName.set(text($event))"
                    />
                  </app-field>
                  <app-field label="Email address" controlId="profile-email" hint="Starts as the email on your account.">
                    <input
                      id="profile-email"
                      appControl
                      type="email"
                      autocomplete="email"
                      placeholder="you@email.com"
                      [value]="email()"
                      (input)="email.set(text($event))"
                    />
                  </app-field>
                  <app-field label="Target role" controlId="profile-role" hint="The job you want, in your own words.">
                    <input
                      id="profile-role"
                      appControl
                      placeholder="Accountant"
                      [value]="targetRole()"
                      (input)="targetRole.set(text($event))"
                    />
                  </app-field>
                  <app-field label="Location" controlId="profile-location" hint="Optional. City is enough.">
                    <input
                      id="profile-location"
                      appControl
                      autocomplete="address-level2"
                      placeholder="Harare"
                      [value]="location()"
                      (input)="location.set(text($event))"
                    />
                  </app-field>
                </div>
              </section>

              <section id="where-you-are" class="scroll-mt-6 rounded-[1.5rem] border border-line bg-paper p-5">
                <h2 class="font-semibold text-navy">Where you are now</h2>
                <p class="mt-1 text-sm text-muted">Pick the one that fits. You can change it later.</p>
                <div class="mt-4 grid gap-3" role="radiogroup" aria-label="Where you are now">
                  @for (option of situations; track option.id) {
                    <button
                      type="button"
                      role="radio"
                      [attr.aria-checked]="situation() === option.id"
                      [class]="
                        situation() === option.id
                          ? 'rounded-2xl border border-green bg-green-soft px-4 py-3 text-left'
                          : 'rounded-2xl border border-line bg-paper px-4 py-3 text-left hover:border-green'
                      "
                      (click)="situation.set(option.id)"
                    >
                      <span class="block font-semibold text-navy">{{ option.label }}</span>
                      <span class="mt-1 block text-sm leading-6 text-muted">{{ option.hint }}</span>
                    </button>
                  }
                </div>
              </section>

              <section id="summary" class="scroll-mt-6 rounded-[1.5rem] border border-line bg-paper p-5">
                <h2 class="font-semibold text-navy">Professional summary</h2>
                <p class="mt-1 text-sm text-muted">A few honest lines. Leave this blank if you are not ready.</p>
                <div class="mt-4">
                  <app-field label="Summary" controlId="profile-summary">
                    <textarea
                      id="profile-summary"
                      appControl
                      rows="5"
                      placeholder="What you have actually done, in plain words."
                      [value]="summary()"
                      (input)="summary.set(text($event))"
                    ></textarea>
                  </app-field>
                </div>
              </section>
            </div>
          </div>
        </form>
      }
    </app-workspace-shell>
  `,
})
export class Onboarding {
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly store = inject(ProfileStore);
  private readonly router = inject(Router);
  protected readonly importer = inject(CvImportGate);
  private started = false;
  private userId = '';

  protected readonly situations = situations;
  protected readonly ready = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly fromAccount = signal(false);
  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly email = signal('');
  protected readonly situation = signal('');
  protected readonly targetRole = signal('');
  protected readonly location = signal('');
  protected readonly summary = signal('');
  protected readonly avatarUrl = signal('');

  protected readonly name = computed(() =>
    displayName({ firstName: this.firstName(), lastName: this.lastName() }),
  );
  protected readonly draft = computed(() => ({
    firstName: this.firstName(),
    lastName: this.lastName(),
    situation: this.situation(),
    targetRole: this.targetRole(),
    location: this.location(),
    summary: this.summary(),
  }));
  protected readonly progress = computed(() => profileProgress(this.draft()));
  protected readonly nudge = computed(() => profileNudge(this.progress()));
  protected readonly lead = computed(() =>
    this.fromAccount()
      ? 'We filled this in from the account you used to sign in. Change anything that is wrong.'
      : 'This account did not include a name. Add your first name so the dashboard knows who you are.',
  );
  protected readonly sections = computed(() => [
    {
      id: 'personal-details',
      label: 'Personal details',
      done: Boolean(this.firstName().trim() && this.lastName().trim()),
    },
    { id: 'where-you-are', label: 'Where you are', done: Boolean(this.situation()) },
    { id: 'summary', label: 'Summary', done: Boolean(this.summary().trim()) },
  ]);

  constructor() {
    effect(() => {
      if (!this.clerk?.isLoaded() || this.started) {
        return;
      }
      const user = this.clerk.user();
      if (!user) {
        return;
      }
      this.started = true;
      void this.prefill();
    });
  }

  protected text(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.error.set('');
    if (!this.firstName().trim()) {
      this.error.set('Add your first name, or skip and set it later.');
      return;
    }
    await this.persist();
  }

  protected async skip(): Promise<void> {
    this.error.set('');
    await this.persist();
  }

  private async prefill(): Promise<void> {
    const user = this.clerk?.user();
    if (!user) {
      return;
    }
    this.userId = user.id;
    const accountFirst = user.firstName ?? '';
    const accountLast = user.lastName ?? '';
    const accountEmail = user.primaryEmailAddress?.emailAddress ?? '';
    const accountPhoto = user.hasImage ? user.imageUrl : '';
    this.fromAccount.set(Boolean(accountFirst || accountLast || accountPhoto));

    try {
      const saved = await this.store.load(user.id);
      this.firstName.set(saved?.firstName || accountFirst);
      this.lastName.set(saved?.lastName || accountLast);
      this.email.set(saved?.email || accountEmail);
      this.situation.set(saved?.situation ?? '');
      this.targetRole.set(saved?.targetRole ?? '');
      this.location.set(saved?.location ?? '');
      this.summary.set(saved?.summary ?? '');
      this.avatarUrl.set(accountPhoto || saved?.avatarUrl || '');
    } catch (error) {
      this.firstName.set(accountFirst);
      this.lastName.set(accountLast);
      this.email.set(accountEmail);
      this.avatarUrl.set(accountPhoto);
      this.error.set(error instanceof Error ? error.message : 'Your profile could not be loaded.');
    }
    this.ready.set(true);
  }

  private async persist(): Promise<void> {
    if (!this.userId || this.busy()) {
      return;
    }
    const profile: CareerProfile = {
      userId: this.userId,
      firstName: this.firstName().trim(),
      lastName: this.lastName().trim(),
      email: this.email().trim(),
      situation: this.situation(),
      targetRole: this.targetRole().trim(),
      location: this.location().trim(),
      summary: this.summary().trim(),
      avatarUrl: this.avatarUrl(),
      onboarded: true,
    };
    this.busy.set(true);
    try {
      await this.store.save(profile);
      await this.router.navigateByUrl('/dashboard');
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Your profile could not be saved.');
      this.busy.set(false);
    }
  }
}
