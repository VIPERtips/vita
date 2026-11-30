import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { LucideCheck, LucideChevronDown } from '@lucide/angular';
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

type StepId = 'basics' | 'goal' | 'situation' | 'summary';
type SaveStatus = 'idle' | 'pending' | 'saving' | 'saved' | 'error';

@Component({
  selector: 'app-onboarding',
  imports: [WorkspaceShell, Button, Field, Control, LucideCheck, LucideChevronDown],
  template: `
    <app-workspace-shell crumb="Career profile" [name]="name()" [imageUrl]="avatarUrl()">
      @if (!ready()) {
        <div class="grid gap-4" role="status" aria-busy="true">
          <span class="sr-only">Getting your details.</span>
          <div class="h-9 w-2/3 max-w-md animate-pulse rounded-xl bg-green-mist motion-reduce:animate-none"></div>
          <div class="h-4 w-1/2 max-w-sm animate-pulse rounded-lg bg-green-mist motion-reduce:animate-none"></div>
          <div class="mt-4 grid items-start gap-4 lg:grid-cols-[12rem_minmax(0,1fr)_19rem]">
            <div class="hidden gap-2 lg:grid">
              @for (n of [1, 2, 3, 4]; track n) {
                <div class="h-10 animate-pulse rounded-xl bg-green-mist motion-reduce:animate-none"></div>
              }
            </div>
            <div class="grid gap-3">
              @for (n of [1, 2, 3, 4]; track n) {
                <div class="h-20 animate-pulse rounded-[1.5rem] bg-green-mist motion-reduce:animate-none"></div>
              }
            </div>
            <div class="hidden h-80 animate-pulse rounded-[1.5rem] bg-green-mist motion-reduce:animate-none xl:block"></div>
          </div>
        </div>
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
                class="min-h-11 cursor-pointer px-2 text-sm font-semibold text-muted underline-offset-4 hover:text-navy hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                [disabled]="busy()"
                (click)="skip()"
              >
                @if (action() === 'skip') {
                  <span class="inline-flex items-center gap-2">
                    <span class="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                    Saving
                  </span>
                } @else {
                  I'll finish this later
                }
              </button>
              <button
                class="!cursor-pointer !rounded-full disabled:!cursor-not-allowed"
                appButton
                type="button"
                variant="secondary"
                [disabled]="busy()"
                (click)="importer.open.set(true)"
              >
                Import a PDF
              </button>
              <button class="!cursor-pointer !rounded-full disabled:!cursor-not-allowed" appButton type="submit" [disabled]="busy()">
                <span class="inline-flex items-center gap-2">
                  @if (action() === 'save') {
                    <span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                    Saving
                  } @else {
                    Save profile
                  }
                </span>
              </button>
            </div>
          </div>

          <p class="mt-3 max-w-2xl text-sm leading-6 text-muted">{{ lead() }}</p>

          <div class="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div class="w-full max-w-xl">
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
                <div class="h-full rounded-full bg-green transition-[width] duration-500 motion-reduce:transition-none" [style.width.%]="progress()"></div>
              </div>
              <p class="mt-2 text-sm leading-6 text-muted" aria-live="polite">{{ nudge() }}</p>
            </div>

            <div class="flex items-center gap-4 pb-1">
              <p class="flex items-center gap-2 text-sm text-muted" role="status" aria-live="polite">
                @switch (status()) {
                  @case ('saving') {
                    <span class="size-3.5 animate-spin rounded-full border-2 border-green border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                    Saving changes
                  }
                  @case ('pending') {
                    <span class="size-2 rounded-full bg-muted" aria-hidden="true"></span>
                    Unsaved changes
                  }
                  @case ('saved') {
                    <svg lucideCheck class="text-green" aria-hidden="true" [size]="14"></svg>
                    All changes saved
                  }
                  @case ('error') {
                    <span class="size-2 rounded-full bg-navy" aria-hidden="true"></span>
                    Could not save
                    <button class="cursor-pointer font-semibold text-navy underline underline-offset-4" type="button" (click)="retry()">Try again</button>
                  }
                  @default {
                    <span class="size-2 rounded-full bg-line" aria-hidden="true"></span>
                    Saves as you type
                  }
                }
              </p>
              <button
                class="min-h-10 cursor-pointer rounded-full border border-line bg-paper px-4 text-sm font-semibold text-navy hover:border-green"
                type="button"
                [attr.aria-expanded]="previewOpen()"
                aria-controls="profile-preview"
                (click)="previewOpen.set(!previewOpen())"
              >
                {{ previewOpen() ? 'Hide preview' : 'Show preview' }}
              </button>
            </div>
          </div>

          @if (error()) {
            <p class="mt-4 rounded-2xl border border-line bg-paper px-4 py-3 text-sm text-navy" role="alert">{{ error() }}</p>
          }

          <div
            class="mt-6 grid items-start gap-4"
            [class]="
              previewOpen()
                ? 'lg:grid-cols-[12rem_minmax(0,1fr)] xl:grid-cols-[12rem_minmax(0,1fr)_19rem]'
                : 'lg:grid-cols-[12rem_minmax(0,1fr)]'
            "
          >
            <nav class="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-6 lg:grid lg:gap-1 lg:overflow-visible lg:pb-0" aria-label="Profile steps">
              @for (step of steps(); track step.id; let i = $index) {
                <button
                  class="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3 text-left text-sm font-semibold text-navy hover:bg-paper focus-visible:outline-2 focus-visible:outline-green"
                  [class]="isOpen(step.id) ? 'bg-paper' : ''"
                  type="button"
                  [attr.aria-current]="isOpen(step.id) ? 'step' : null"
                  (click)="goTo(step.id)"
                >
                  <span
                    class="grid size-6 shrink-0 place-items-center rounded-full text-xs"
                    [class]="step.done ? 'bg-green text-white' : 'border border-line text-muted'"
                  >
                    @if (step.done) {
                      <svg lucideCheck aria-hidden="true" [size]="12"></svg>
                    } @else {
                      {{ i + 1 }}
                    }
                  </span>
                  {{ step.label }}
                </button>
              }
            </nav>

            <div class="grid gap-3">
              @for (step of steps(); track step.id; let i = $index; let last = $last) {
                <section
                  class="scroll-mt-6 rounded-[1.5rem] border bg-paper transition-colors"
                  [class]="isOpen(step.id) ? 'border-green' : 'border-line hover:border-green'"
                  [id]="step.id"
                >
                  <h2>
                    <button
                      class="flex w-full cursor-pointer items-center gap-3 rounded-[1.5rem] px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-green"
                      type="button"
                      [attr.aria-expanded]="isOpen(step.id)"
                      [attr.aria-controls]="step.id + '-panel'"
                      (click)="toggle(step.id)"
                    >
                      <span
                        class="grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold"
                        [class]="step.done ? 'bg-green text-white' : 'border border-line text-navy'"
                      >
                        @if (step.done) {
                          <svg lucideCheck aria-hidden="true" [size]="16"></svg>
                        } @else {
                          {{ i + 1 }}
                        }
                      </span>
                      <span class="min-w-0 flex-1">
                        <span class="block font-semibold text-navy">{{ step.label }}</span>
                        <span class="block truncate text-sm text-muted">{{ isOpen(step.id) ? step.hint : step.meta }}</span>
                      </span>
                      <svg
                        lucideChevronDown
                        class="shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none"
                        [class]="isOpen(step.id) ? 'rotate-180' : ''"
                        aria-hidden="true"
                        [size]="18"
                      ></svg>
                    </button>
                  </h2>

                  <div
                    class="grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none"
                    [class]="isOpen(step.id) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                    [id]="step.id + '-panel'"
                    [attr.inert]="isOpen(step.id) ? null : ''"
                  >
                    <div class="min-h-0 overflow-hidden">
                      <div class="px-5 pb-5">
                        @switch (step.id) {
                          @case ('basics') {
                            <div class="grid gap-4 sm:grid-cols-2">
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
                              <div class="sm:col-span-2">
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
                              </div>
                            </div>
                          }
                          @case ('goal') {
                            <div class="grid gap-4 sm:grid-cols-2">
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
                          }
                          @case ('situation') {
                            <div class="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Where you are now">
                              @for (option of situations; track option.id) {
                                <button
                                  type="button"
                                  role="radio"
                                  class="cursor-pointer"
                                  [attr.aria-checked]="situation() === option.id"
                                  [class]="
                                    situation() === option.id
                                      ? 'flex items-start gap-3 rounded-2xl border border-green bg-green-soft px-4 py-3 text-left'
                                      : 'flex items-start gap-3 rounded-2xl border border-line bg-paper px-4 py-3 text-left hover:border-green'
                                  "
                                  (click)="situation.set(option.id)"
                                >
                                  <span
                                    class="mt-1 grid size-4 shrink-0 place-items-center rounded-full border"
                                    [class]="situation() === option.id ? 'border-green bg-green' : 'border-line'"
                                  >
                                    @if (situation() === option.id) {
                                      <span class="size-1.5 rounded-full bg-white"></span>
                                    }
                                  </span>
                                  <span>
                                    <span class="block font-semibold text-navy">{{ option.label }}</span>
                                    <span class="mt-1 block text-sm leading-6 text-muted">{{ option.hint }}</span>
                                  </span>
                                </button>
                              }
                            </div>
                          }
                          @case ('summary') {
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
                            <p class="mt-2 text-right text-xs text-muted">{{ summary().trim().length }} characters</p>
                          }
                        }

                        <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
                          @if (i > 0) {
                            <button
                              class="min-h-10 cursor-pointer rounded-full px-4 text-sm font-semibold text-muted hover:text-navy"
                              type="button"
                              (click)="goTo(steps()[i - 1].id)"
                            >
                              Back
                            </button>
                          } @else {
                            <span></span>
                          }
                          @if (!last) {
                            <button
                              class="min-h-10 cursor-pointer rounded-full border border-line bg-paper px-5 text-sm font-semibold text-navy hover:border-green"
                              type="button"
                              (click)="goTo(steps()[i + 1].id)"
                            >
                              Continue
                            </button>
                          } @else {
                            <button class="!cursor-pointer !rounded-full disabled:!cursor-not-allowed" appButton type="submit" [disabled]="busy()">
                              <span class="inline-flex items-center gap-2">
                                @if (action() === 'save') {
                                  <span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                                  Saving
                                } @else {
                                  Save profile
                                }
                              </span>
                            </button>
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              }
            </div>

            @if (previewOpen()) {
              <aside id="profile-preview" class="lg:col-start-2 xl:sticky xl:top-6 xl:col-start-3" aria-label="Profile preview">
                <div class="rounded-[1.5rem] border border-line bg-paper p-5">
                  <div class="flex items-center justify-between gap-3">
                    <h2 class="font-semibold text-navy">Live preview</h2>
                    <button
                      class="cursor-pointer text-sm font-semibold text-muted underline-offset-4 hover:text-navy hover:underline"
                      type="button"
                      (click)="previewOpen.set(false)"
                    >
                      Collapse
                    </button>
                  </div>
                  <div class="mt-4 flex items-center gap-3">
                    @if (avatarUrl()) {
                      <img class="size-12 rounded-full object-cover" [src]="avatarUrl()" alt="" />
                    } @else {
                      <span class="grid size-12 place-items-center rounded-full bg-green-soft text-sm font-semibold text-navy">{{ initials() }}</span>
                    }
                    <div class="min-w-0">
                      <p class="truncate font-display text-xl text-navy">{{ name() || 'Your name' }}</p>
                      <p class="truncate text-sm text-muted">{{ targetRole().trim() || 'Target role' }}</p>
                    </div>
                  </div>
                  <dl class="mt-4 grid gap-3 text-sm">
                    <div>
                      <dt class="font-semibold text-navy">Contact</dt>
                      <dd class="truncate text-muted">{{ email().trim() || 'Email address' }}</dd>
                      <dd class="truncate text-muted">{{ location().trim() || 'Location' }}</dd>
                    </div>
                    <div>
                      <dt class="font-semibold text-navy">Where you are</dt>
                      <dd class="text-muted">{{ situationLabel() || 'Not picked yet' }}</dd>
                    </div>
                    <div>
                      <dt class="font-semibold text-navy">Summary</dt>
                      <dd class="line-clamp-6 leading-6 text-muted">{{ summary().trim() || 'Your summary shows here as you write it.' }}</dd>
                    </div>
                  </dl>
                </div>
              </aside>
            }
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
  private onboarded = false;
  private lastKey = '';
  private saving = false;

  protected readonly situations = situations;
  protected readonly ready = signal(false);
  protected readonly action = signal<'' | 'save' | 'skip'>('');
  protected readonly busy = computed(() => this.action() !== '');
  protected readonly error = signal('');
  protected readonly status = signal<SaveStatus>('idle');
  protected readonly previewOpen = signal(true);
  protected readonly openSteps = signal<StepId[]>(['basics']);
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
  protected readonly initials = computed(
    () => `${this.firstName().trim().charAt(0)}${this.lastName().trim().charAt(0)}`.toUpperCase() || '?',
  );
  protected readonly situationLabel = computed(
    () => this.situations.find((option) => option.id === this.situation())?.label ?? '',
  );
  protected readonly draft = computed(() => ({
    firstName: this.firstName(),
    lastName: this.lastName(),
    situation: this.situation(),
    targetRole: this.targetRole(),
    location: this.location(),
    summary: this.summary(),
  }));
  private readonly snapshot = computed(() => JSON.stringify({ ...this.draft(), email: this.email() }));
  protected readonly progress = computed(() => profileProgress(this.draft()));
  protected readonly nudge = computed(() => profileNudge(this.progress()));
  protected readonly lead = computed(() =>
    this.fromAccount()
      ? 'We filled this in from the account you used to sign in. Change anything that is wrong.'
      : 'This account did not include a name. Add your first name so the dashboard knows who you are.',
  );
  protected readonly steps = computed(() => [
    {
      id: 'basics' as StepId,
      label: 'About you',
      hint: 'Change anything that came from your sign-in account.',
      done: Boolean(this.firstName().trim() && this.lastName().trim()),
      meta: this.name() || 'Not started',
    },
    {
      id: 'goal' as StepId,
      label: 'Your goal',
      hint: 'The role you want and where you want it.',
      done: Boolean(this.targetRole().trim()),
      meta: [this.targetRole().trim(), this.location().trim()].filter(Boolean).join(', ') || 'Not started',
    },
    {
      id: 'situation' as StepId,
      label: 'Where you are',
      hint: 'Pick the one that fits. You can change it later.',
      done: Boolean(this.situation()),
      meta: this.situationLabel() || 'Not started',
    },
    {
      id: 'summary' as StepId,
      label: 'Summary',
      hint: 'A few honest lines. Leave this blank if you are not ready.',
      done: Boolean(this.summary().trim()),
      meta: this.summary().trim() || 'Not started',
    },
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

    effect((onCleanup) => {
      const key = this.snapshot();
      if (!this.ready() || key === this.lastKey) {
        return;
      }
      untracked(() => {
        if (this.status() !== 'saving') {
          this.status.set('pending');
        }
      });
      const timer = setTimeout(() => void this.autosave(), 1200);
      onCleanup(() => clearTimeout(timer));
    });
  }

  protected isOpen(id: StepId): boolean {
    return this.openSteps().includes(id);
  }

  protected toggle(id: StepId): void {
    this.openSteps.update((open) => (open.includes(id) ? open.filter((item) => item !== id) : [...open, id]));
  }

  protected goTo(id: StepId): void {
    this.openSteps.set([id]);
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    );
  }

  protected text(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected retry(): void {
    void this.autosave();
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.error.set('');
    if (!this.firstName().trim()) {
      this.error.set('Add your first name, or skip and set it later.');
      this.goTo('basics');
      return;
    }
    await this.persist('save');
  }

  protected async skip(): Promise<void> {
    this.error.set('');
    await this.persist('skip');
  }

  private build(onboarded: boolean): CareerProfile {
    return {
      userId: this.userId,
      firstName: this.firstName().trim(),
      lastName: this.lastName().trim(),
      email: this.email().trim(),
      situation: this.situation(),
      targetRole: this.targetRole().trim(),
      location: this.location().trim(),
      summary: this.summary().trim(),
      avatarUrl: this.avatarUrl(),
      onboarded,
    };
  }

  private async autosave(): Promise<void> {
    if (!this.userId || this.saving || this.busy() || !this.ready()) {
      return;
    }
    this.saving = true;
    this.status.set('saving');
    try {
      let key = this.snapshot();
      while (key !== this.lastKey) {
        const current = key;
        await this.store.save(this.build(this.onboarded));
        this.lastKey = current;
        key = this.snapshot();
      }
      this.status.set('saved');
    } catch {
      this.status.set('error');
    } finally {
      this.saving = false;
    }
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
      this.onboarded = Boolean(saved?.onboarded);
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
    this.lastKey = this.snapshot();
    this.ready.set(true);
  }

  private async persist(kind: 'save' | 'skip'): Promise<void> {
    if (!this.userId || this.busy()) {
      return;
    }
    this.action.set(kind);
    try {
      await this.store.save(this.build(true));
      this.onboarded = true;
      this.lastKey = this.snapshot();
      await this.router.navigateByUrl('/dashboard');
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Your profile could not be saved.');
      this.action.set('');
    }
  }
}