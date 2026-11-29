import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import {
  LucideArrowRight,
  LucideCheck,
  LucideFileText,
  LucideLeaf,
  LucideSparkles,
  LucideUser,
} from '@lucide/angular';
import { Button } from '../../shared/ui/button';
import { cvTemplates } from '../../shared/cv-templates';
import { Control, Field } from '../../shared/ui/field';
import { TextLink } from '../../shared/ui/text-link';

interface PathOption {
  label: string;
  hint: string;
  icon: 'file' | 'leaf' | 'user' | 'spark';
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
    LucideArrowRight,
    LucideCheck,
    LucideFileText,
    LucideLeaf,
    LucideSparkles,
    LucideUser,
  ],
  template: `
    <div class="relative min-h-[calc(100dvh-5rem)] overflow-hidden">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-0 right-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_70%)]"
      ></div>

      <div
        class="relative mx-auto grid max-w-[80rem] gap-10 px-5 py-12 sm:px-10 lg:grid-cols-[1fr_0.95fr] lg:items-stretch lg:gap-0 lg:py-0"
      >
        <aside
          class="relative hidden overflow-hidden rounded-[1.75rem] bg-navy-deep text-paper lg:flex lg:min-h-[calc(100dvh-5rem)] lg:rounded-none lg:px-12 lg:py-16"
          aria-hidden="true"
        >
          <div class="surface-grid absolute inset-0 opacity-[0.1]"></div>
          <div
            class="auth-glow pointer-events-none absolute -top-16 -left-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,#36c66b44,transparent_70%)]"
          ></div>
          <div class="relative flex w-full max-w-md flex-col justify-between">
            <div>
              <p class="type-kicker text-green-bright">Build your profile</p>
              <p class="mt-6 font-display text-4xl leading-[1.05] tracking-tight">
                Two short steps.<br />
                Then a draft you can grow.
              </p>
              <p class="mt-6 text-sm leading-7 text-[#c8d4c4]">
                Choose your path, add a name, and open a session draft. Nothing is invented — and
                nothing leaves this browser yet.
              </p>
            </div>

            <div class="mt-12 space-y-4">
              @for (hint of panelHints; track hint.title; let i = $index) {
                <div
                  class="flex items-start gap-4 rounded-panel border border-white/10 bg-white/[0.04] p-4"
                  [class.opacity-50]="step() <= i"
                  [class.border-green]="step() > i"
                >
                  <span
                    class="flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    [class]="
                      step() > i ? 'bg-green text-navy' : 'bg-white/10 text-paper'
                    "
                  >
                    @if (step() > i) {
                      <svg lucideCheck [size]="14"></svg>
                    } @else {
                      0{{ i + 1 }}
                    }
                  </span>
                  <div>
                    <p class="text-sm font-semibold">{{ hint.title }}</p>
                    <p class="mt-1 text-xs leading-5 text-[#c8d4c4]">{{ hint.text }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </aside>

        <div class="flex items-center lg:px-12 lg:py-16">
          <div class="mx-auto w-full max-w-lg">
            <div class="mb-8 grid grid-cols-2 gap-3" aria-label="Progress">
              @for (label of steps; track label; let i = $index) {
                <div>
                  <div
                    class="h-1.5 rounded-full transition-colors"
                    [class]="step() > i ? 'bg-green' : 'bg-line'"
                  ></div>
                  <p
                    class="mt-2 text-xs font-medium"
                    [class]="step() > i ? 'text-green-ink' : 'text-muted'"
                  >
                    {{ label }}
                  </p>
                </div>
              }
            </div>

            @if (chosen(); as template) {
              <p class="mb-6 rounded-[1rem] bg-green-soft px-4 py-3 text-sm leading-6 text-green-ink">
                You opened {{ template.name }}. This visit remembers the choice. The editor that
                applies the layout comes later — start with your path below.
              </p>
            }

            @if (step() === 1) {
              <div class="animate-rise">
                <p class="type-kicker text-green-ink">Step 01 / 02</p>
                <h1 id="start-heading" class="type-title mt-4 text-balance">
                  Where are you in your journey?
                </h1>
                <p class="mt-3 text-sm leading-7 text-muted">
                  Pick the closest match. You can change this later.
                </p>

                <div class="mt-7 space-y-3" role="radiogroup" aria-label="Career stage">
                  @for (option of paths; track option.label) {
                    <button
                      type="button"
                      role="radio"
                      class="flex min-h-20 w-full items-center gap-3 rounded-panel border px-4 py-3 text-left transition-colors"
                      [class]="
                        path() === option.label
                          ? 'border-green bg-green-soft'
                          : 'border-line bg-paper/80 hover:border-green/50'
                      "
                      [attr.aria-checked]="path() === option.label"
                      (click)="path.set(option.label)"
                    >
                      <span
                        class="flex size-10 shrink-0 items-center justify-center rounded-control bg-green-soft text-green-ink"
                      >
                        @switch (option.icon) {
                          @case ('file') {
                            <svg lucideFileText aria-hidden="true" [size]="20"></svg>
                          }
                          @case ('leaf') {
                            <svg lucideLeaf aria-hidden="true" [size]="20"></svg>
                          }
                          @case ('user') {
                            <svg lucideUser aria-hidden="true" [size]="20"></svg>
                          }
                          @case ('spark') {
                            <svg lucideSparkles aria-hidden="true" [size]="20"></svg>
                          }
                        }
                      </span>
                      <span class="min-w-0 flex-1">
                        <span class="block text-sm font-semibold">{{ option.label }}</span>
                        <span class="mt-1 block text-sm text-muted">{{ option.hint }}</span>
                      </span>
                      <span
                        class="flex size-5 shrink-0 items-center justify-center rounded-full border"
                        [class]="
                          path() === option.label
                            ? 'border-green bg-green text-white'
                            : 'border-line'
                        "
                        aria-hidden="true"
                      >
                        @if (path() === option.label) {
                          <svg lucideCheck [size]="12"></svg>
                        }
                      </span>
                    </button>
                  }
                </div>

                <button appButton class="mt-7 w-full" type="button" (click)="goBasics()">
                  Continue
                  <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
                </button>
              </div>
            } @else if (step() === 2) {
              <div class="animate-rise">
                <p class="type-kicker text-green-ink">Step 02 / 02</p>
                <h1 id="start-heading" class="type-title mt-4 text-balance">A few basics.</h1>
                <p class="mt-3 text-sm leading-7 text-muted">
                  Only what you want on a CV. You can edit everything later.
                </p>

                <form class="mt-7 space-y-5" (ngSubmit)="finish()">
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

                  <button appButton class="w-full" type="submit" [disabled]="!canFinish()">
                    Open my draft
                    <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
                  </button>
                </form>

                <button
                  type="button"
                  class="mt-4 inline-flex min-h-11 text-sm text-muted"
                  (click)="step.set(1)"
                >
                  ← Previous step
                </button>
              </div>
            } @else {
              <div class="animate-rise">
                <p class="type-kicker text-green-ink">You’re in</p>
                <h1 id="start-heading" class="type-title mt-4 text-balance">
                  {{ greeting() }}
                </h1>
                <p class="mt-4 text-base leading-8 text-muted">
                  Your starting point is saved for this browser session. The full CV editor is next —
                  for now, you have a clear path and the basics ready.
                </p>

                <div
                  class="relative mt-7 overflow-hidden rounded-[1.25rem] border border-line bg-paper p-6"
                >
                  <div aria-hidden="true" class="absolute top-0 right-0 h-24 w-24 bg-[radial-gradient(circle,#edf5e9,transparent_70%)]"></div>
                  <dl class="relative space-y-3 text-sm">
                    <div class="flex justify-between gap-4">
                      <dt class="text-muted">Path</dt>
                      <dd class="font-semibold text-right">{{ path() }}</dd>
                    </div>
                    <div class="flex justify-between gap-4 border-t border-line pt-3">
                      <dt class="text-muted">Name</dt>
                      <dd class="font-semibold text-right">{{ fullName() }}</dd>
                    </div>
                    @if (targetRole()) {
                      <div class="flex justify-between gap-4 border-t border-line pt-3">
                        <dt class="text-muted">Target role</dt>
                        <dd class="font-semibold text-right">{{ targetRole() }}</dd>
                      </div>
                    }
                  </dl>
                </div>

                <p class="mt-6 rounded-panel bg-green-soft p-4 text-sm leading-7 text-green-ink">
                  Preview only. Nothing is stored on a server yet. Refreshing this page clears the
                  session.
                </p>

                <div class="mt-8 flex flex-wrap gap-3">
                  <a appButton routerLink="/">Back to homepage</a>
                  <button appButton variant="secondary" type="button" (click)="reset()">
                    Start again
                  </button>
                </div>
              </div>
            }

            @if (step() < 3) {
              <p class="mt-10">
                <a appTextLink routerLink="/">← Back to homepage</a>
              </p>
            }
          </div>
        </div>
      </div>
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
  protected readonly steps = ['Your journey', 'The basics'] as const;
  protected readonly step = signal(1);
  protected readonly path = signal('Working professional');
  protected readonly fullName = signal('');
  protected readonly targetRole = signal('');

  protected readonly panelHints = [
    {
      title: 'Your journey',
      text: 'Student, graduate, professional, or changing direction.',
    },
    {
      title: 'The basics',
      text: 'Name and optional target role — everything else comes later.',
    },
  ] as const;

  protected readonly paths: readonly PathOption[] = [
    {
      label: 'Student / attachment seeker',
      hint: 'Start with learning and potential',
      icon: 'file',
    },
    {
      label: 'Recent graduate',
      hint: 'Turn your qualification into a first step',
      icon: 'leaf',
    },
    {
      label: 'Working professional',
      hint: 'Bring your experience into focus',
      icon: 'user',
    },
    {
      label: 'Career changer',
      hint: 'Find the thread to your next direction',
      icon: 'spark',
    },
  ];

  protected readonly canFinish = computed(() => this.fullName().trim().length > 1);
  protected readonly greeting = computed(() => {
    const first = this.fullName().trim().split(/\s+/)[0];
    return first ? `${first}, your draft is ready to grow.` : 'Your draft is ready to grow.';
  });

  protected goBasics(): void {
    this.step.set(2);
  }

  protected finish(): void {
    if (!this.canFinish()) {
      return;
    }
    this.step.set(3);
  }

  protected reset(): void {
    this.step.set(1);
    this.fullName.set('');
    this.targetRole.set('');
  }
}
