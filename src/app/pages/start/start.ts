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
      <a appTextLink routerLink="/">Back to home</a>

      <div class="mt-6 flex items-center gap-3" aria-label="Steps">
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
          You picked {{ template.name }}. We will remember that for this visit. The editor that
          places your details into the layout is not ready yet.
        </p>
      }

      @if (step() === 1) {
        <div class="animate-rise mt-8">
          <h1 id="start-heading" class="type-title text-balance">What should this CV focus on?</h1>
          <p class="mt-3 max-w-xl text-base leading-7 text-muted">
            Choose the closest match. This decides what appears first. You can still include the
            rest of your experience later. Vita will not invent jobs, dates, or qualifications.
          </p>

          <div class="mt-8 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="What this CV should focus on">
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
            Continue to your name
            <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
          </button>
        </div>
      } @else if (step() === 2) {
        <div class="animate-rise mt-8">
          <h1 id="start-heading" class="type-title text-balance">What name should appear on the CV?</h1>
          <p class="mt-3 max-w-xl text-base leading-7 text-muted">
            You chose <span class="font-semibold text-navy">{{ path() }}</span>. Add the name an
            employer should read. A target role is optional.
          </p>

          <form class="mt-8 max-w-lg space-y-5" (ngSubmit)="finish()">
            <app-field
              label="Full name"
              controlId="full-name"
              hint="The name at the top of the CV. Example: Tariro Moyo."
            >
              <input
                id="full-name"
                appControl
                name="fullName"
                type="text"
                autocomplete="name"
                required
                placeholder="Your full name"
                aria-describedby="full-name-hint"
                [ngModel]="fullName()"
                (ngModelChange)="fullName.set($event)"
              />
            </app-field>
            @if (nameMissing()) {
              <p class="text-sm text-green-ink" role="alert">
                Add the full name that should appear on the CV. Use at least two letters.
              </p>
            }

            <app-field
              label="Role you are applying for"
              controlId="target-role"
              hint="Optional. Example: Graduate software developer, or attachment in accounting."
            >
              <input
                id="target-role"
                appControl
                name="targetRole"
                type="text"
                placeholder="Graduate software developer"
                aria-describedby="target-role-hint"
                [ngModel]="targetRole()"
                (ngModelChange)="targetRole.set($event)"
              />
            </app-field>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button appButton type="submit" [disabled]="fullName().trim().length < 2 && tried()">
                Save these details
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
          <p class="type-kicker text-green-ink">Saved for this visit</p>
          <h1 id="start-heading" class="type-title mt-3 text-balance">{{ greeting() }}</h1>
          <p class="mt-4 max-w-xl text-base leading-8 text-muted">
            These details stay in this browser until you refresh or close the tab. The editor where
            you write the full CV is not ready yet. You can still compare layouts.
          </p>

          <dl class="mt-8 max-w-lg divide-y divide-line rounded-[1.25rem] border border-line bg-paper">
            <div class="flex items-start justify-between gap-6 px-5 py-4">
              <dt class="text-sm text-muted">Focus</dt>
              <dd class="text-right text-sm font-semibold">{{ path() }}</dd>
            </div>
            <div class="flex items-start justify-between gap-6 px-5 py-4">
              <dt class="text-sm text-muted">Name on the CV</dt>
              <dd class="text-right text-sm font-semibold">{{ fullName() }}</dd>
            </div>
            <div class="flex items-start justify-between gap-6 px-5 py-4">
              <dt class="text-sm text-muted">Role you want</dt>
              <dd class="text-right text-sm font-semibold">{{ targetRole().trim() || 'Not added yet' }}</dd>
            </div>
            @if (chosen(); as template) {
              <div class="flex items-start justify-between gap-6 px-5 py-4">
                <dt class="text-sm text-muted">Layout you chose</dt>
                <dd class="text-right text-sm font-semibold">{{ template.name }}</dd>
              </div>
            }
          </dl>

          <div class="mt-8 flex flex-wrap gap-3">
            <a appButton routerLink="/templates">Browse templates</a>
            <button appButton variant="secondary" type="button" (click)="reset()">Start over</button>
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

  protected readonly steps = ['Your situation', 'Your name'] as const;
  protected readonly step = signal(1);
  protected readonly path = signal('');
  protected readonly fullName = signal('');
  protected readonly targetRole = signal('');
  protected readonly tried = signal(false);

  protected readonly paths: readonly PathOption[] = [
    {
      id: 'student',
      label: 'Student or attachment',
      hint: 'School, projects, and learning come first. A job is not required.',
      icon: 'study',
    },
    {
      id: 'graduate',
      label: 'Recent graduate',
      hint: 'Your qualification comes first, plus any work you can describe honestly.',
      icon: 'grad',
    },
    {
      id: 'professional',
      label: 'Working professional',
      hint: 'The jobs you have actually held come first.',
      icon: 'work',
    },
    {
      id: 'change',
      label: 'Changing careers',
      hint: 'Skills that carry over come first. Do not invent a history you do not have.',
      icon: 'change',
    },
  ];

  protected readonly canFinish = computed(() => this.fullName().trim().length > 1);
  protected readonly nameMissing = computed(() => this.tried() && !this.canFinish());
  protected readonly greeting = computed(() => {
    const first = this.fullName().trim().split(/\s+/)[0];
    return first ? `${first}, you are ready to begin.` : 'You are ready to begin.';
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
