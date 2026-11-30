import { Component, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideCheck,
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
        <p class="text-base text-navy">Opening your dashboard.</p>
      } @else if (error()) {
        <h1 class="font-display text-3xl text-navy">Your dashboard</h1>
        <p class="mt-3 text-base text-navy" role="alert">{{ error() }}</p>
        <a class="mt-6 inline-flex" appButton routerLink="/onboarding">Open career profile</a>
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
                <a class="!rounded-full" appButton routerLink="/start">
                  Build my CV
                  <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
                </a>
                <button
                  class="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[#101a33] px-5 text-sm font-semibold text-paper hover:bg-[#182644]"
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
              <svg class="size-[5.5rem] shrink-0" viewBox="0 0 88 88" aria-hidden="true">
                <circle cx="44" cy="44" r="36" fill="none" stroke="#edf5e9" stroke-width="8" />
                <circle
                  cx="44"
                  cy="44"
                  r="36"
                  fill="none"
                  stroke="#1d9e50"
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
            @if (gap()) {
              <p class="mt-4 flex items-start gap-2 text-sm leading-6 text-muted">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-[#e39b2b]" aria-hidden="true"></span>
                {{ gap() }}
              </p>
            }
            <a class="mt-5 w-full !rounded-full lg:mt-auto" appButton variant="secondary" routerLink="/onboarding">
              {{ progress() < 100 ? 'Complete my profile' : 'Review my profile' }}
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </article>
        </div>

        <div class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          @for (action of actions; track action.title) {
            @if (action.icon === 'upload') {
              <button
                class="flex flex-col items-start rounded-[1.25rem] border border-line bg-paper p-4 text-left hover:border-green"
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
                class="flex flex-col items-start rounded-[1.25rem] border border-line bg-paper p-4 no-underline hover:border-green"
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

        <section class="mt-4 rounded-[1.75rem] border border-line bg-paper p-5 sm:p-6">
          <div class="flex items-center justify-between gap-3">
            <h2 class="font-semibold text-navy">Your path to a ready application</h2>
            <p class="text-sm text-muted">{{ doneSteps() }} of 3 done</p>
          </div>

          <div class="relative mt-5">
            <ol class="flex flex-col gap-4 md:flex-row md:items-center">
              @for (step of path(); track step.href; let last = $last) {
                <li class="flex items-center gap-3" [class]="last ? 'md:shrink-0' : 'md:min-w-0 md:flex-1'">
                  <a class="inline-flex min-h-11 shrink-0 items-center gap-2.5 no-underline" [routerLink]="step.href">
                    @if (step.done) {
                      <span class="inline-flex size-7 items-center justify-center rounded-full bg-green text-white">
                        <svg lucideCheck aria-hidden="true" [size]="14"></svg>
                      </span>
                    } @else {
                      <span
                        class="inline-flex size-7 items-center justify-center rounded-full bg-[#eef2ea] text-sm font-semibold text-muted"
                      >
                        {{ step.n }}
                      </span>
                    }
                    <span class="text-sm font-semibold" [class]="step.done ? 'text-navy' : 'text-muted'">
                      {{ step.label }}
                    </span>
                  </a>
                  @if (!last) {
                    <span class="hidden h-px min-w-6 flex-1 md:block" [class]="step.done ? 'bg-green' : 'bg-line'"></span>
                  }
                </li>
              }
            </ol>

            @if (progress() === 100 && note()) {
              <div
                class="mt-4 flex items-center gap-2 rounded-full border border-line bg-paper py-1.5 pr-2 pl-1.5 shadow-[0_10px_30px_-18px_rgba(11,23,56,0.55)] md:absolute md:top-1/2 md:left-1/2 md:z-10 md:mt-0 md:w-max md:max-w-[32rem] md:-translate-x-1/2 md:-translate-y-1/2"
              >
                <span class="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-green text-white">
                  <svg lucideCheck aria-hidden="true" [size]="14"></svg>
                </span>
                <p class="text-sm text-navy">Your profile is ready. Let's make your next move.</p>
                <button
                  class="inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-green-soft hover:text-navy"
                  type="button"
                  aria-label="Dismiss"
                  (click)="note.set(false)"
                >
                  <svg lucideX aria-hidden="true" [size]="14"></svg>
                </button>
              </div>
            }
          </div>
        </section>

        @if (cv.file(); as file) {
          <p class="mt-4 text-sm leading-6 text-muted">
            {{ file.name }} is in this browser for this visit. It has not been read into your profile.
          </p>
        }

        @if (store.storage === 'device') {
          <p class="mt-2 text-sm leading-6 text-muted">
            Saved in this browser for now. It will move to your account store once Supabase is connected.
          </p>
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
      return 'Add the final details';
    }
    return this.nudge();
  });
  protected readonly gap = computed(() => {
    const profile = this.profile();
    if (!profile || this.progress() >= 100) {
      return '';
    }
    if (!profile.summary.trim()) {
      return 'Add a short summary when you are ready.';
    }
    if (!profile.location.trim()) {
      return 'Add a location when you are ready.';
    }
    if (!profile.targetRole.trim()) {
      return 'Add the role you want when you are ready.';
    }
    if (!profile.situation.trim()) {
      return 'Say where you are in your career when you are ready.';
    }
    return '';
  });
  protected readonly doneSteps = computed(() => (this.progress() === 100 ? 1 : 0));
  protected readonly path = computed(() => [
    { n: 1, label: 'Complete your profile', href: '/onboarding', done: this.progress() === 100 },
    { n: 2, label: 'Build a CV', href: '/start', done: false },
    { n: 3, label: 'Tailor to a job', href: '/tailor', done: false },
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
      void this.open();
    });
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
