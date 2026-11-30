import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideCheck,
  LucideChevronDown,
  LucideClock,
  LucideFileText,
  LucideMail,
  LucideSparkles,
  LucideUpload,
  LucideUserRound,
  LucideX,
} from '@lucide/angular';
import { ClerkService } from 'ngx-clerk';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import {
  displayName,
  profileNudge,
  profileProgress,
  type CareerProfile,
} from '../../shared/profile/career-profile';
import { HeldCvStore } from '../../shared/profile/held-cv';
import { ProfileStore } from '../../shared/profile/profile-store';
import { Button } from '../../shared/ui/button';
import { CvImportGate } from '../../shared/ui/cv-import';

@Component({
  selector: 'app-dashboard',
  imports: [
    WorkspaceShell,
    Button,
    RouterLink,
    LucideArrowRight,
    LucideCheck,
    LucideChevronDown,
    LucideClock,
    LucideFileText,
    LucideMail,
    LucideSparkles,
    LucideUpload,
    LucideUserRound,
    LucideX,
  ],
  template: `
    <app-workspace-shell crumb="Overview" [name]="name()" [imageUrl]="imageUrl()">
      @if (!ready()) {
        <div class="grid gap-4" role="status" aria-busy="true">
          <span class="sr-only">Opening your dashboard.</span>
          <div class="h-10 w-3/4 max-w-xl animate-pulse rounded-xl bg-green-mist motion-reduce:animate-none"></div>
          <div class="h-4 w-1/2 max-w-sm animate-pulse rounded-lg bg-green-mist motion-reduce:animate-none"></div>
          <div class="mt-2 grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_20.5rem]">
            <div class="h-72 animate-pulse rounded-[1.75rem] bg-green-mist motion-reduce:animate-none"></div>
            <div class="h-72 animate-pulse rounded-[1.75rem] bg-green-mist motion-reduce:animate-none"></div>
          </div>
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            @for (n of [1, 2, 3, 4]; track n) {
              <div class="h-32 animate-pulse rounded-[1.25rem] bg-green-mist motion-reduce:animate-none"></div>
            }
          </div>
          <div class="h-28 animate-pulse rounded-[1.75rem] bg-green-mist motion-reduce:animate-none"></div>
        </div>
      } @else if (error()) {
        <h1 class="font-display text-3xl text-navy">Your dashboard</h1>
        <p class="mt-3 max-w-xl rounded-2xl border border-line bg-paper px-4 py-3 text-base text-navy" role="alert">{{ error() }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <button class="!cursor-pointer !rounded-full" appButton type="button" (click)="reload()">Try again</button>
          <a class="cursor-pointer !rounded-full" appButton variant="secondary" routerLink="/onboarding">Open career profile</a>
        </div>
      } @else {
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div class="max-w-xl">
            <h1 class="font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-navy sm:text-[2.65rem]">
              {{ greeting() }}
            </h1>
            <p class="mt-2 text-[15px] text-muted">A little progress today. A world of possibilities tomorrow.</p>
          </div>
          <p class="inline-flex items-center gap-1.5 text-sm text-muted">
            <svg lucideClock aria-hidden="true" [size]="15"></svg>
            {{ today }}
          </p>
        </div>

        <div class="mt-6 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.55fr)_20.5rem]">
          <article class="flex flex-col overflow-hidden rounded-[1.75rem] bg-navy px-6 py-7 text-paper sm:px-8 sm:py-8 lg:flex-row lg:items-stretch lg:gap-4">
            <div class="flex min-w-0 flex-1 flex-col">
              <p
                class="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-paper uppercase"
              >
                <svg lucideSparkles class="text-green-bright" aria-hidden="true" [size]="12"></svg>
                For your next application
              </p>
              <h2 class="mt-5 max-w-md font-display text-[2.15rem] leading-[1.02] font-medium text-balance sm:text-5xl">
                Your experience.
                <span class="mt-1 block text-green-bright">A CV that gets noticed.</span>
              </h2>
              <p class="mt-4 max-w-sm text-sm leading-6 text-paper/75">
                Add your education, projects, and work once. Shape it for every opportunity.
              </p>
              <div class="mt-6 flex flex-wrap gap-3">
                <a class="cursor-pointer !rounded-full" appButton routerLink="/start">
                  Build my CV
                  <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
                </a>
                <button
                  class="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#101a33] px-5 text-sm font-semibold text-paper hover:bg-[#182644] focus-visible:outline-2 focus-visible:outline-green-bright"
                  type="button"
                  (click)="importer.open.set(true)"
                >
                  <svg lucideUpload aria-hidden="true" [size]="16"></svg>
                  Upload PDF
                </button>
              </div>
              <p class="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-paper px-2.5 py-1.5 text-xs font-semibold text-navy shadow-md lg:mt-auto">
                <span class="inline-flex size-5 items-center justify-center rounded-full bg-green text-white">
                  <svg lucideCheck aria-hidden="true" [size]="12"></svg>
                </span>
                Your story, beautifully presented
              </p>
            </div>

            <div class="relative mt-6 hidden h-56 w-48 shrink-0 lg:mt-0 lg:block" aria-hidden="true">
              <div class="absolute top-1 left-0 h-48 w-36 rotate-[7deg] rounded-md bg-[#f3f6f1] p-3 shadow-lg">
                <span class="block h-2 w-16 rounded-full bg-[#d5ddd4]"></span>
                <span class="mt-4 block h-1.5 rounded-full bg-[#d5ddd4]"></span>
                <span class="mt-1.5 block h-1.5 w-4/5 rounded-full bg-[#d5ddd4]"></span>
                <span class="mt-4 block h-1.5 w-2/3 rounded-full bg-[#d5ddd4]"></span>
              </div>
              <div class="absolute top-5 left-7 w-[9.5rem] rotate-[2deg] rounded-md bg-paper p-3 text-navy shadow-xl">
                <p class="truncate text-[10px] font-bold tracking-[0.12em] uppercase">{{ paperName() }}</p>
                <p class="mt-0.5 truncate text-[9px] text-muted">{{ paperRole() }}</p>
                @for (section of paperSections; track section) {
                  <p class="mt-2.5 text-[8px] font-bold tracking-[0.14em] text-green uppercase">{{ section }}</p>
                  <span class="mt-1 block h-1 rounded-full bg-line"></span>
                  <span class="mt-1 block h-1 w-4/5 rounded-full bg-line"></span>
                }
              </div>
            </div>
          </article>

          <article class="flex h-full flex-col rounded-[1.75rem] border border-line bg-paper p-5 sm:p-6">
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-sm font-semibold text-navy">Your career profile</h2>
              <svg lucideUserRound class="text-muted" aria-hidden="true" [size]="16"></svg>
            </div>
            <div class="mt-5 flex items-center gap-4">
              <svg
                class="size-[5.5rem] shrink-0"
                viewBox="0 0 88 88"
                role="img"
                [attr.aria-label]="'Profile progress, ' + progress() + ' percent'"
              >
                <circle cx="44" cy="44" r="36" fill="none" class="stroke-green-mist" stroke-width="8" />
                <circle
                  cx="44"
                  cy="44"
                  r="36"
                  fill="none"
                  class="stroke-green transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none"
                  stroke-width="8"
                  stroke-linecap="round"
                  [attr.stroke-dasharray]="ring"
                  [attr.stroke-dashoffset]="ringOffset()"
                  transform="rotate(-90 44 44)"
                />
                <text x="44" y="49" text-anchor="middle" class="fill-navy text-[15px] font-bold">
                  {{ progress() }}%
                </text>
              </svg>
              <div>
                <p class="font-semibold text-navy">{{ statusTitle() }}</p>
                <p class="mt-1 text-sm leading-6 text-muted">{{ statusDetail() }}</p>
              </div>
            </div>
            <ul class="mt-4 grid gap-1.5 border-t border-line pt-4" aria-label="Profile checklist">
              @for (item of checklist(); track item.label) {
                <li class="flex items-center gap-2 text-sm" [class]="item.done ? 'text-navy' : 'text-muted'">
                  <span
                    class="inline-flex size-4 shrink-0 items-center justify-center rounded-full"
                    [class]="item.done ? 'bg-green text-white' : 'border border-line'"
                  >
                    @if (item.done) {
                      <svg lucideCheck aria-hidden="true" [size]="10"></svg>
                    }
                  </span>
                  {{ item.label }}
                  <span class="sr-only">{{ item.done ? 'done' : 'not done' }}</span>
                </li>
              }
            </ul>
            <a class="mt-5 w-full cursor-pointer !rounded-full lg:mt-auto" appButton variant="secondary" routerLink="/onboarding">
              {{ progress() < 100 ? 'Complete my profile' : 'Review my profile' }}
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </article>
        </div>

        <section class="mt-6" aria-labelledby="actions-heading">
          <h2 id="actions-heading" class="text-sm font-semibold text-navy">Start something</h2>
          <div class="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            @for (action of actions; track action.title) {
              @if (action.icon === 'upload') {
                <button
                  class="flex cursor-pointer flex-col items-start rounded-[1.25rem] border border-line bg-paper p-4 text-left hover:border-green focus-visible:outline-2 focus-visible:outline-green"
                  type="button"
                  (click)="importer.open.set(true)"
                >
                  <span class="inline-flex size-10 items-center justify-center rounded-xl {{ action.well }}">
                    <svg lucideUpload aria-hidden="true" [size]="18"></svg>
                  </span>
                  <span class="mt-4 text-sm font-semibold text-navy">{{ action.title }}</span>
                  <span class="mt-1 text-sm text-muted">{{ action.detail }}</span>
                </button>
              } @else {
                <a
                  class="flex cursor-pointer flex-col items-start rounded-[1.25rem] border border-line bg-paper p-4 no-underline hover:border-green focus-visible:outline-2 focus-visible:outline-green"
                  [routerLink]="action.href"
                >
                  <span class="inline-flex size-10 items-center justify-center rounded-xl {{ action.well }}">
                    @switch (action.icon) {
                      @case ('build') {
                        <svg lucideFileText aria-hidden="true" [size]="18"></svg>
                      }
                      @case ('tailor') {
                        <svg lucideSparkles aria-hidden="true" [size]="18"></svg>
                      }
                      @case ('letter') {
                        <svg lucideMail aria-hidden="true" [size]="18"></svg>
                      }
                    }
                  </span>
                  <span class="mt-4 text-sm font-semibold text-navy">{{ action.title }}</span>
                  <span class="mt-1 text-sm text-muted">{{ action.detail }}</span>
                </a>
              }
            }
          </div>
        </section>

        <section class="mt-6 rounded-[1.75rem] border border-line bg-paper">
          <h2>
            <button
              class="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[1.75rem] px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-green sm:px-6"
              type="button"
              [attr.aria-expanded]="pathOpen()"
              aria-controls="path-panel"
              (click)="pathOpen.set(!pathOpen())"
            >
              <span class="font-semibold text-navy">Your path to a ready application</span>
              <span class="flex items-center gap-3 text-sm text-muted">
                {{ doneSteps() }} of {{ path().length }} done
                <svg
                  lucideChevronDown
                  class="transition-transform duration-200 motion-reduce:transition-none"
                  [class]="pathOpen() ? 'rotate-180' : ''"
                  aria-hidden="true"
                  [size]="18"
                ></svg>
              </span>
            </button>
          </h2>

          <div
            id="path-panel"
            class="grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none"
            [class]="pathOpen() ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
            [attr.inert]="pathOpen() ? null : ''"
          >
            <div class="min-h-0 overflow-hidden">
              <div class="px-5 pb-5 sm:px-6 sm:pb-6">
                @if (progress() === 100 && note()) {
                  <div class="mb-4 flex items-center gap-2 rounded-full border border-line bg-green-soft py-1.5 pr-2 pl-1.5" role="status">
                    <span class="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-green text-white">
                      <svg lucideCheck aria-hidden="true" [size]="14"></svg>
                    </span>
                    <p class="min-w-0 flex-1 text-sm text-navy">Your profile is ready. Let's make your next move.</p>
                    <button
                      class="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-paper hover:text-navy focus-visible:outline-2 focus-visible:outline-green"
                      type="button"
                      aria-label="Dismiss"
                      (click)="note.set(false)"
                    >
                      <svg lucideX aria-hidden="true" [size]="14"></svg>
                    </button>
                  </div>
                }

                <ol class="flex flex-col gap-4 md:flex-row md:items-center">
                  @for (step of path(); track step.href; let i = $index; let last = $last) {
                    <li class="flex items-center gap-3" [class]="last ? 'md:shrink-0' : 'md:min-w-0 md:flex-1'">
                      <a
                        class="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 no-underline focus-visible:outline-2 focus-visible:outline-green"
                        [routerLink]="step.href"
                        [attr.aria-current]="i === currentStep() ? 'step' : null"
                      >
                        @if (step.done) {
                          <span class="inline-flex size-7 items-center justify-center rounded-full bg-green text-white">
                            <svg lucideCheck aria-hidden="true" [size]="14"></svg>
                          </span>
                        } @else {
                          <span
                            class="inline-flex size-7 items-center justify-center rounded-full text-sm font-semibold"
                            [class]="i === currentStep() ? 'bg-navy text-paper' : 'bg-[#eef2ea] text-muted'"
                          >
                            {{ step.n }}
                          </span>
                        }
                        <span class="text-sm font-semibold" [class]="step.done || i === currentStep() ? 'text-navy' : 'text-muted'">
                          {{ step.label }}
                        </span>
                      </a>
                      @if (!last) {
                        <span class="hidden h-px min-w-6 flex-1 md:block" [class]="step.done ? 'bg-green' : 'bg-line'"></span>
                      }
                    </li>
                  }
                </ol>
              </div>
            </div>
          </div>
        </section>

        @if (cv.file() || store.storage === 'device') {
          <div class="mt-4 grid gap-2 text-sm leading-6 text-muted">
            @if (cv.file(); as file) {
              <p>{{ file.name }} is in this browser for this visit. It has not been read into your profile.</p>
            }
            @if (store.storage === 'device') {
              <p>Saved in this browser for now. It will move to your account store once Supabase is connected.</p>
            }
          </div>
        }
      }
    </app-workspace-shell>
  `,
})
export class Dashboard {
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly router = inject(Router);
  protected readonly store = inject(ProfileStore);
  protected readonly cv = inject(HeldCvStore);
  protected readonly importer = inject(CvImportGate);
  private started = false;

  protected readonly ring = 2 * Math.PI * 36;
  protected readonly today = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
  protected readonly paperSections = ['Profile', 'Experience', 'Education', 'Skills'];
  protected readonly actions = [
    {
      href: '/start',
      title: 'Build a CV',
      detail: 'Start fresh. Stand out.',
      icon: 'build',
      well: 'bg-[#e7f6ee] text-green',
    },
    {
      href: '/tailor',
      title: 'Tailor to a job',
      detail: 'The right words for the role.',
      icon: 'tailor',
      well: 'bg-[#eeeefe] text-[#4f46c5]',
    },
    {
      href: '/cover-letters',
      title: 'Write a cover letter',
      detail: 'Make a personal introduction.',
      icon: 'letter',
      well: 'bg-[#fdeef3] text-[#c25478]',
    },
    {
      href: '',
      title: 'Improve an existing CV',
      detail: 'Upload a PDF to begin.',
      icon: 'upload',
      well: 'bg-[#e7f6ee] text-green',
    },
  ] as const;

  protected readonly ready = signal(false);
  protected readonly error = signal('');
  protected readonly note = signal(true);
  protected readonly pathOpen = signal(true);
  protected readonly profile = signal<CareerProfile | null>(null);

  protected readonly name = computed(() => {
    const profile = this.profile();
    return profile ? displayName(profile) : '';
  });

  protected readonly imageUrl = computed(() => this.profile()?.avatarUrl ?? '');
  protected readonly greeting = computed(() => {
    const first = this.profile()?.firstName.trim();
    return first ? `Your next chapter starts here, ${first}.` : 'Your next chapter starts here.';
  });
  protected readonly paperName = computed(() => this.name() || 'Your name');
  protected readonly paperRole = computed(() => this.profile()?.targetRole.trim() || 'Career profile');
  protected readonly progress = computed(() => {
    const profile = this.profile();
    return profile ? profileProgress(profile) : 0;
  });
  protected readonly ringOffset = computed(() => this.ring * (1 - this.progress() / 100));
  protected readonly nudge = computed(() => profileNudge(this.progress()));
  protected readonly checklist = computed(() => {
    const profile = this.profile();
    return [
      { label: 'Name', done: Boolean(profile?.firstName.trim() && profile?.lastName.trim()) },
      { label: 'Target role', done: Boolean(profile?.targetRole.trim()) },
      { label: 'Location', done: Boolean(profile?.location.trim()) },
      { label: 'Where you are', done: Boolean(profile?.situation.trim()) },
      { label: 'Summary', done: Boolean(profile?.summary.trim()) },
    ];
  });
  protected readonly statusTitle = computed(() => {
    const progress = this.progress();
    if (progress >= 100) {
      return 'Ready to use';
    }
    if (progress >= 70) {
      return 'Looking good!';
    }
    return 'You are making progress';
  });
  protected readonly statusDetail = computed(() => {
    const progress = this.progress();
    if (progress >= 100) {
      return 'Your starting profile is filled in.';
    }
    if (progress >= 70) {
      return 'Add the final details.';
    }
    return this.nudge();
  });
  protected readonly path = computed(() => [
    { n: 1, label: 'Complete your profile', href: '/onboarding', done: this.progress() === 100 },
    { n: 2, label: 'Build a CV', href: '/start', done: false },
    { n: 3, label: 'Tailor to a job', href: '/tailor', done: false },
  ]);
  protected readonly doneSteps = computed(() => this.path().filter((step) => step.done).length);
  protected readonly currentStep = computed(() => this.path().findIndex((step) => !step.done));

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
      void this.open();
    });
  }

  protected reload(): void {
    this.error.set('');
    this.ready.set(false);
    void this.open();
  }

  private async open(): Promise<void> {
    const user = this.clerk?.user();
    if (!user) {
      return;
    }
    try {
      const saved = await this.store.load(user.id);
      if (!saved?.onboarded) {
        await this.router.navigateByUrl('/onboarding', { replaceUrl: true });
        return;
      }
      const photo = user.hasImage ? user.imageUrl : saved.avatarUrl;
      this.profile.set({ ...saved, avatarUrl: photo });
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Your profile could not be loaded.');
    }
    this.ready.set(true);
  }
}