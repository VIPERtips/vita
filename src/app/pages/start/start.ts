import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  LucideArrowLeft,
  LucideArrowRight,
  LucideBriefcase,
  LucideBookOpen,
  LucideCheck,
  LucideGraduationCap,
  LucideRefreshCw,
} from '@lucide/angular';
import { ClerkService } from 'ngx-clerk';
import { map } from 'rxjs';
import { cvTemplates } from '../../shared/cv-templates';
import { DraftPanel } from '../../shared/draft/draft-panel';
import { displayName, situationLabel } from '../../shared/profile/career-profile';
import { ProfileStore } from '../../shared/profile/profile-store';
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
    DraftPanel,
    LucideArrowLeft,
    LucideArrowRight,
    LucideBriefcase,
    LucideCheck,
    LucideGraduationCap,
    LucideRefreshCw,
    LucideBookOpen,
  ],
  template: `
    <div class="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <a appTextLink routerLink="/">Back to home</a>

      <nav class="mt-5" aria-label="Steps">
        <ol class="grid grid-cols-3 gap-1.5 sm:gap-2">
          @for (label of steps; track label; let i = $index) {
            <li class="min-w-0">
              <button
                class="flex w-full min-w-0 items-center gap-2 rounded-2xl px-2 py-2 text-left disabled:cursor-default sm:px-3"
                [class]="step() === i + 1 ? 'bg-paper shadow-[0_12px_30px_-22px_rgba(11,23,56,0.7)]' : ''"
                type="button"
                [disabled]="i + 1 > step()"
                [attr.aria-current]="step() === i + 1 ? 'step' : null"
                (click)="jump(i + 1)"
              >
                <span
                  class="grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold"
                  [class]="
                    step() > i + 1
                      ? 'bg-green text-white'
                      : step() === i + 1
                        ? 'bg-navy text-paper'
                        : 'bg-line text-muted'
                  "
                >
                  @if (step() > i + 1) {
                    <svg lucideCheck aria-hidden="true" [size]="13"></svg>
                  } @else {
                    {{ i + 1 }}
                  }
                </span>
                <span class="truncate text-xs font-semibold sm:text-sm" [class]="step() === i + 1 ? 'text-navy' : 'text-muted'">
                  {{ label }}
                </span>
              </button>
            </li>
          }
        </ol>
        <div
          class="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuemin="1"
          aria-valuemax="3"
          [attr.aria-valuenow]="step()"
          [attr.aria-label]="'Step ' + step() + ' of 3'"
        >
          <div class="h-full rounded-full bg-green transition-[width] duration-300 motion-reduce:transition-none" [style.width.%]="(step() / 3) * 100"></div>
        </div>
      </nav>

      <div
        class="mt-5 items-start gap-5"
        [class]="step() < 3 ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_18rem]' : ''"
      >
        <section class="min-w-0 rounded-[1.75rem] border border-line bg-paper p-4 shadow-[0_18px_50px_-36px_rgba(11,23,56,0.55)] sm:p-6 lg:p-8">
          @if (step() === 1) {
            <div class="animate-rise">
              <p class="type-kicker text-green-ink">Step 1 of 3</p>
              <h1 id="start-heading" class="mt-3 font-display text-3xl text-balance text-navy sm:text-4xl">
                What should this CV focus on?
              </h1>
              <p class="mt-3 max-w-2xl text-base leading-7 text-muted">
                Choose the closest match. This decides what appears first. Vita will not invent jobs, dates, or qualifications.
              </p>

              <div class="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="What this CV should focus on">
                @for (option of paths; track option.id) {
                  <button
                    type="button"
                    role="radio"
                    class="flex min-h-36 flex-col items-start rounded-[1.25rem] border px-4 py-4 text-left"
                    [class]="
                      path() === option.label
                        ? 'border-green bg-green-soft'
                        : 'border-line bg-paper hover:border-green/50'
                    "
                    [attr.aria-checked]="path() === option.label"
                    (click)="path.set(option.label)"
                  >
                    <span class="flex w-full items-center justify-between gap-3">
                      <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-paper text-green-ink shadow-[0_0_0_1px_rgba(227,232,223,1)]">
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
                    <span class="mt-4 block text-sm font-semibold text-navy">{{ option.label }}</span>
                    <span class="mt-1 block text-sm leading-6 text-muted">{{ option.hint }}</span>
                  </button>
                }
              </div>

              <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button appButton class="w-full !rounded-full sm:w-auto" type="button" [disabled]="!path()" (click)="step.set(2)">
                  Continue to your notes
                  <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
                </button>
              </div>
            </div>
          } @else if (step() === 2) {
            <div class="animate-rise">
              <p class="type-kicker text-green-ink">Step 2 of 3</p>
              <h1 id="start-heading" class="mt-3 font-display text-3xl text-balance text-navy sm:text-4xl">
                What can this CV say?
              </h1>
              <p class="mt-3 max-w-2xl text-base leading-7 text-muted">
                You chose <span class="font-semibold text-navy">{{ path() }}</span>. Write only what is true. No account is
                required.
              </p>

              <form class="mt-6 grid gap-5 sm:grid-cols-2" (ngSubmit)="goJob()">
                <app-field label="Full name" controlId="full-name" hint="The name at the top of the CV.">
                  <input
                    id="full-name"
                    appControl
                    name="fullName"
                    type="text"
                    autocomplete="name"
                    required
                    placeholder="Your full name"
                    [ngModel]="fullName()"
                    (ngModelChange)="fullName.set($event)"
                  />
                </app-field>
                <app-field label="Email" controlId="email" hint="Optional. Printed only if you type it.">
                  <input
                    id="email"
                    appControl
                    name="email"
                    type="email"
                    autocomplete="email"
                    placeholder="you@email.com"
                    [ngModel]="email()"
                    (ngModelChange)="email.set($event)"
                  />
                </app-field>
                <app-field label="Location" controlId="location" hint="Optional. Town or city.">
                  <input
                    id="location"
                    appControl
                    name="location"
                    type="text"
                    placeholder="Harare"
                    [ngModel]="location()"
                    (ngModelChange)="location.set($event)"
                  />
                </app-field>
                <app-field label="Role you are applying for" controlId="target-role">
                  <input
                    id="target-role"
                    appControl
                    name="targetRole"
                    type="text"
                    placeholder="Graduate software developer"
                    [ngModel]="targetRole()"
                    (ngModelChange)="targetRole.set($event)"
                  />
                </app-field>
                <div class="sm:col-span-2">
                  <app-field
                    label="What you have actually done"
                    controlId="notes"
                    hint="Jobs, study, projects, and dates. Leave out anything you cannot stand behind."
                  >
                    <textarea
                      id="notes"
                      appControl
                      name="notes"
                      rows="7"
                      required
                      class="min-h-40 resize-y"
                      placeholder="BSc student at the University of Zimbabwe, 2023 to 2027. Built a stock tracker for a campus shop."
                      [ngModel]="notes()"
                      (ngModelChange)="notes.set($event)"
                    ></textarea>
                  </app-field>
                </div>
                @if (notesMissing()) {
                  <p class="text-sm text-green-ink sm:col-span-2" role="alert">
                    Add your name and a few true lines about your experience.
                  </p>
                }
                <div class="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                  <button appButton variant="ghost" class="w-full !rounded-full sm:w-auto" type="button" (click)="step.set(1)">
                    <svg lucideArrowLeft aria-hidden="true" [size]="16"></svg>
                    Back
                  </button>
                  <button appButton class="w-full !rounded-full sm:w-auto" type="submit">
                    Continue to the job
                    <svg lucideArrowRight aria-hidden="true" [size]="17"></svg>
                  </button>
                </div>
              </form>
            </div>
          } @else {
            <div class="animate-rise">
              <p class="type-kicker text-green-ink">Step 3 of 3</p>
              <h1 id="start-heading" class="mt-3 font-display text-3xl text-balance text-navy sm:text-4xl">
                Which job is this for?
              </h1>
              <p class="mt-3 max-w-2xl text-base leading-7 text-muted">
                Paste the vacancy. The draft uses its keywords only where they match the notes you wrote, and it uses the
                layout you pick.
              </p>

              <div class="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]">
                <div class="min-w-0">
                  <label class="block text-sm font-semibold text-navy" for="job">Job description</label>
                  <textarea
                    id="job"
                    class="mt-2 min-h-52 w-full resize-y rounded-2xl border border-line bg-surface px-4 py-3 text-base leading-6 text-navy placeholder:text-muted focus-visible:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:min-h-72"
                    placeholder="Paste the role, requirements, and responsibilities."
                    [value]="job()"
                    (input)="job.set(text($event))"
                  ></textarea>
                  <button appButton class="mt-4 w-full !rounded-full sm:w-auto" variant="ghost" type="button" (click)="step.set(2)">
                    <svg lucideArrowLeft aria-hidden="true" [size]="16"></svg>
                    Back to your notes
                  </button>
                </div>

                <app-draft-panel
                  kind="cv"
                  [profile]="facts()"
                  [name]="fullName()"
                  [role]="targetRole()"
                  [focus]="path()"
                  [contact]="contact()"
                  [job]="job()"
                  [initialTemplate]="templateId()"
                />
              </div>
            </div>
          }
        </section>

        @if (step() < 3) {
          <aside class="mt-4 rounded-[1.75rem] border border-line bg-paper p-5 lg:sticky lg:top-24 lg:mt-0">
            <p class="type-kicker text-green-ink">So far</p>
            <dl class="mt-4 grid gap-4 text-sm">
              <div>
                <dt class="font-semibold text-navy">Focus</dt>
                <dd class="mt-1 leading-6 text-muted">{{ path() || 'Not chosen yet' }}</dd>
              </div>
              <div>
                <dt class="font-semibold text-navy">Name</dt>
                <dd class="mt-1 leading-6 break-words text-muted">{{ fullName().trim() || 'Added on the next step' }}</dd>
              </div>
              <div>
                <dt class="font-semibold text-navy">Layout</dt>
                <dd class="mt-1 leading-6 text-muted">{{ layoutName() }}</dd>
              </div>
            </dl>
            <p class="mt-5 text-sm leading-6 text-muted">
              Only the notes you type can appear on the page. A vacancy keyword is used when your notes already say it.
            </p>
          </aside>
        }
      </div>
    </div>
  `,
})
export class Start {
  private readonly route = inject(ActivatedRoute);
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly profiles = inject(ProfileStore);
  private filled = false;

  protected readonly steps = ['Situation', 'Notes', 'Job'] as const;
  protected readonly step = signal(1);
  protected readonly path = signal('');
  protected readonly fullName = signal('');
  protected readonly email = signal('');
  protected readonly location = signal('');
  protected readonly targetRole = signal('');
  protected readonly notes = signal('');
  protected readonly job = signal('');
  protected readonly tried = signal(false);

  protected readonly templateId = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('template') || 'professional')),
    { initialValue: 'professional' },
  );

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

  protected readonly canContinue = computed(() => this.fullName().trim().length > 1 && this.notes().trim().length > 1);
  protected readonly notesMissing = computed(() => this.tried() && !this.canContinue());
  protected readonly contact = computed(() =>
    [this.email().trim(), this.location().trim()].filter(Boolean).join(' · '),
  );
  protected readonly layoutName = computed(
    () => cvTemplates.find((item) => item.id === this.templateId())?.name ?? 'The Professional',
  );
  protected readonly facts = computed(() =>
    [
      `Name: ${this.fullName().trim()}`,
      this.email().trim() ? `Email: ${this.email().trim()}` : '',
      this.location().trim() ? `Location: ${this.location().trim()}` : '',
      this.targetRole().trim() ? `Target role: ${this.targetRole().trim()}` : '',
      `Focus: ${this.path()}`,
      this.notes().trim(),
    ]
      .filter(Boolean)
      .join('\n'),
  );

  constructor() {
    effect(() => {
      const user = this.clerk?.user();
      if (!this.clerk?.isLoaded() || !user || this.filled) {
        return;
      }
      this.filled = true;
      void this.prefill(user.id, user.firstName ?? '', user.lastName ?? '', user.primaryEmailAddress?.emailAddress ?? '');
    });
  }

  protected text(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected jump(target: number): void {
    if (target >= 1 && target < this.step()) {
      this.step.set(target);
    }
  }

  protected goJob(): void {
    this.tried.set(true);
    if (!this.canContinue()) {
      return;
    }
    this.step.set(3);
  }

  private async prefill(userId: string, first: string, last: string, email: string): Promise<void> {
    const saved = await this.profiles.load(userId).catch(() => null);
    if (!saved) {
      if (!this.fullName()) {
        this.fullName.set([first, last].filter(Boolean).join(' '));
      }
      if (!this.email()) {
        this.email.set(email);
      }
      return;
    }
    this.fullName.set(displayName(saved) || this.fullName());
    this.email.set(saved.email || email);
    this.location.set(saved.location);
    this.targetRole.set(saved.targetRole);
    this.notes.set(saved.summary);
    const label = situationLabel(saved.situation);
    if (label) {
      this.path.set(label);
    }
  }
}
