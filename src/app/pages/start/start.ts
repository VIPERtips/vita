import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  LucideArrowLeft,
  LucideArrowRight,
  LucideBriefcase,
  LucideCheck,
  LucideGraduationCap,
  LucideRefreshCw,
  LucideBookOpen,
} from '@lucide/angular';
import { map } from 'rxjs';
import { cvTemplates } from '../../shared/cv-templates';
import { Button } from '../../shared/ui/button';
import { Control, Field } from '../../shared/ui/field';
import { TextLink } from '../../shared/ui/text-link';

interface PathOption {
  id: string;
  label: string;
  hint: string;
  icon: 'study' | 'grad' | 'work' | 'change';
}

@Component({
  selector: 'app-start',
  imports: [
    FormsModule,
    RouterLink,
    Button,
    Field,
    Control,
    TextLink,
    LucideArrowLeft,
    LucideArrowRight,
    LucideBriefcase,
    LucideCheck,
    LucideGraduationCap,
    LucideRefreshCw,
    LucideBookOpen,
  ],
  template: `
    <div class="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
      <a appTextLink routerLink="/">← Back to homepage</a>

      <div class="mt-6 flex items-center gap-3" aria-label="Progress">
        @for (label of steps; track label; let i = $index) {
          <div class="flex items-center gap-2">
            <span
              class="flex size-8 items-center justify-center rounded-full text-sm font-semibold"
              [class]="step() >= i + 1 ? 'bg-navy text-paper' : 'bg-line text-muted'"
            >
              @if (step() > i + 1) {
                <svg lucideCheck aria-hidden="true" [size]="14"></svg>
              } @else {
                {{ i + 1 }}
              }
            </span>
            <span class="text-sm font-medium" [class]="step() === i + 1 ? 'text-navy' : 'text-muted'">
              {{ label }}
            </span>
          </div>
          @if (i === 0) {
            <span
              class="h-px w-8 sm:w-14"
              [class]="step() > 1 ? 'bg-navy' : 'bg-line'"
              aria-hidden="true"
            ></span>
          }
        }
      </div>

      @if (chosen(); as template) {
        <p class="mt-6 rounded-[1rem] bg-green-soft px-4 py-3 text-sm leading-6 text-green-ink">
          Layout in mind: {{ template.name }}. This visit keeps that choice. The editor that applies
          it is not available yet.
        </p>
      }

      @if (step() === 1) {
        <div class="animate-rise mt-8">
          <h1 id="start-heading" class="type-title text-balance">How should this CV lead?</h1>
          <p class="mt-3 max-w-xl text-base leading-7 text-muted">
            Pick the closest match. Vita will not invent jobs, dates, or qualifications to fill the
            page.
          </p>

          <div class="mt-8 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="How the CV should lead">
            @for (option of paths; track option.id) {
              <button
                type="button"
                role="radio"
                class="flex min-h-28 flex-col items-start rounded-[1.15rem] border px-4 py-4 text-left transition-colors"
                [class]="
                  path() === option.label
                    ? 'border-green bg-green-soft'
                    : 'border-line bg-paper hover:border-green/40'
                "
                [attr.aria-checked]="path() === option.label"
                (click)="path.set(option.label)"
              >
                <span class="flex w-full items-center justify-between gap-3">
                  <span class="flex size-10 items-center justify-center rounded-full bg-green-soft text-green-ink">
                    @switch (option.icon) {
                      @case ('study') {
                        <svg lucideBookOpen aria-hidden="true" [size]="18"></svg>
                      }
                      @case ('grad') {
                        <svg lucideGraduationCap aria-hidden="true" [size]="18"></svg>
                      }
                      @case ('work') {
                        <svg lucideBriefcase aria-hidden="true" [size]="18"></svg>
                      }
                      @case ('change') {
                        <svg lucideRefreshCw aria-hidden="true" [size]="18"></svg>
                      }
                    }
                  </span>
                  @if (path() === option.label) {
                    <span class="flex size-6 items-center justify-center rounded-full bg-green text-white">
                      <svg lucideCheck aria-hidden="true" [size]="14"></svg>
                    </span>
                  }
                </span>
                <span class="mt-4 block text-sm font-semibold">{{ option.label }}</span>
                <span class="mt-1 block text-sm leading-6 text-muted">{{ option.hint }}</span>
              </button>
            }
          </div>

          <button appButton class="mt-8" type="button" [disabled]="!path()" (click)="goBasics()">
            Continue
            <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
          </button>
        </div>
      } @else if (step() === 2) {
        <div class="animate-rise mt-8">
          <h1 id="start-heading" class="type-title text-balance">Who is this CV for?</h1>
          <p class="mt-3 max-w-xl text-base leading-7 text-muted">
            Leading as <span class="font-semibold text-navy">{{ path() }}</span>. Add the name that
            should appear on the page. A target role is optional.
          </p>

          <form class="mt-8 max-w-lg space-y-5" (ngSubmit)="finish()">
            <app-field label="Full name" controlId="full-name">
              <input
                id="full-name"
                appControl
                name="fullName"
                type="text"
                autocomplete="name"
                required
                [ngModel]="fullName()"
                (ngModelChange)="fullName.set($event)"
              />
            </app-field>
            @if (nameMissing()) {
              <p class="-mt-3 text-sm text-green-ink" role="alert">Enter the name that should appear on the CV.</p>
            }

            <app-field
              label="Target role"
              controlId="target-role"
              hint="Optional. Example: Graduate software engineer."
            >
              <input
                id="target-role"
                appControl
                name="targetRole"
                type="text"
                aria-describedby="target-role-hint"
                [ngModel]="targetRole()"
                (ngModelChange)="targetRole.set($event)"
              />
            </app-field>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button appButton type="submit" [disabled]="fullName().trim().length < 2 && tried()">
                Open my draft
                <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
              </button>
              <button appButton variant="ghost" type="button" (click)="step.set(1)">
                <svg lucideArrowLeft aria-hidden="true" [size]="16"></svg>
                Back
              </button>
            </div>
          </form>
        </div>
      } @else {
        <div class="animate-rise mt-8">
          <p class="type-kicker text-green-ink">Draft started</p>
          <h1 id="start-heading" class="type-title mt-3 text-balance">{{ greeting() }}</h1>
          <p class="mt-4 max-w-xl text-base leading-8 text-muted">
            These details stay in this browser session only. The editor that turns them into a full
            CV is not built yet.
          </p>

          <dl class="mt-8 max-w-lg divide-y divide-line rounded-[1.25rem] border border-line bg-paper">
            <div class="flex items-start justify-between gap-6 px-5 py-4">
              <dt class="text-sm text-muted">Leads with</dt>
              <dd class="text-right text-sm font-semibold">{{ path() }}</dd>
            </div>
            <div class="flex items-start justify-between gap-6 px-5 py-4">
              <dt class="text-sm text-muted">Name</dt>
              <dd class="text-right text-sm font-semibold">{{ fullName() }}</dd>
            </div>
            <div class="flex items-start justify-between gap-6 px-5 py-4">
              <dt class="text-sm text-muted">Target role</dt>
              <dd class="text-right text-sm font-semibold">{{ targetRole().trim() || 'Not set' }}</dd>
            </div>
            @if (chosen(); as template) {
              <div class="flex items-start justify-between gap-6 px-5 py-4">
                <dt class="text-sm text-muted">Layout</dt>
                <dd class="text-right text-sm font-semibold">{{ template.name }}</dd>
              </div>
            }
          </dl>

          <div class="mt-8 flex flex-wrap gap-3">
            <a appButton routerLink="/templates">Look at layouts</a>
            <button appButton variant="secondary" type="button" (click)="reset()">Start again</button>
          </div>
        </div>
      }
    </div>
  `,
})
export class Start {
  private readonly route = inject(ActivatedRoute);

  protected readonly chosen = toSignal(
    this.route.queryParamMap.pipe(
      map((params) => cvTemplates.find((item) => item.id === params.get('template')) ?? null),
    ),
    { initialValue: null },
  );

  protected readonly steps = ['How it leads', 'Your name'] as const;
  protected readonly step = signal(1);
  protected readonly path = signal('');
  protected readonly fullName = signal('');
  protected readonly targetRole = signal('');
  protected readonly tried = signal(false);

  protected readonly paths: readonly PathOption[] = [
    {
      id: 'student',
      label: 'Student or attachment',
      hint: 'Lead with study, projects, and learning. No job is required.',
      icon: 'study',
    },
    {
      id: 'graduate',
      label: 'Recent graduate',
      hint: 'Lead with your qualification and work you can support.',
      icon: 'grad',
    },
    {
      id: 'professional',
      label: 'Working professional',
      hint: 'Lead with roles you have actually held.',
      icon: 'work',
    },
    {
      id: 'change',
      label: 'Changing direction',
      hint: 'Lead with experience that transfers. Do not invent a new history.',
      icon: 'change',
    },
  ];

  protected readonly canFinish = computed(() => this.fullName().trim().length > 1);
  protected readonly nameMissing = computed(() => this.tried() && !this.canFinish());
  protected readonly greeting = computed(() => {
    const first = this.fullName().trim().split(/\s+/)[0];
    return first ? `${first}, this is your starting point.` : 'This is your starting point.';
  });

  protected goBasics(): void {
    if (!this.path()) {
      return;
    }
    this.step.set(2);
  }

  protected finish(): void {
    this.tried.set(true);
    if (!this.canFinish()) {
      return;
    }
    this.step.set(3);
  }

  protected reset(): void {
    this.step.set(1);
    this.path.set('');
    this.fullName.set('');
    this.targetRole.set('');
    this.tried.set(false);
  }
}
