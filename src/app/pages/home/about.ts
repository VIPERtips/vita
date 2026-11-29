import { Component, signal } from '@angular/core';
import { LucideCheck, LucideGraduationCap, LucideBriefcase, LucideRefreshCw, LucideBookOpen } from '@lucide/angular';
import { Section } from '../../shared/ui/section';

interface Audience {
  label: string;
  note: string;
  icon: 'book' | 'grad' | 'work' | 'change';
}

@Component({
  selector: 'app-about',
  imports: [Section, LucideCheck, LucideGraduationCap, LucideBriefcase, LucideRefreshCw, LucideBookOpen],
  template: `
    <section
      appSection
      tone="surface"
      id="about"
      class="relative scroll-mt-28 overflow-hidden !bg-transparent"
      aria-labelledby="about-heading"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_70%)]"
      ></div>

      <div class="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p class="type-kicker text-green-ink">Who Vita is for</p>
          <h1 id="about-heading" class="type-title mt-4 text-balance">
            A clearer CV, from experience you already have.
          </h1>
          <p class="mt-6 max-w-md text-base leading-8 text-muted">
            Vita is for a first job, an attachment, a career change, or a better role. You organise
            your real experience. We help you present it so an employer can read it quickly. We do
            not invent jobs, dates, or qualifications.
          </p>

          <ul class="mt-8 space-y-3">
            @for (point of points; track point) {
              <li class="flex items-start gap-3 text-sm leading-6 text-ink">
                <span
                  class="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-green-soft text-green-ink"
                >
                  <svg lucideCheck aria-hidden="true" [size]="14"></svg>
                </span>
                {{ point }}
              </li>
            }
          </ul>
        </div>

        <div class="relative">
          <div
            aria-hidden="true"
            class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-green-mist/80 via-paper to-green-soft"
          ></div>
          <div class="relative grid gap-3 p-2 sm:grid-cols-2">
            @for (item of audiences; track item.label; let i = $index) {
              <button
                type="button"
                class="min-h-[7.5rem] rounded-[1.25rem] border p-5 text-left transition-colors"
                [class]="
                  active() === i
                    ? 'border-green bg-paper'
                    : 'border-transparent bg-paper/70 hover:bg-paper'
                "
                [attr.aria-pressed]="active() === i"
                (click)="active.set(i)"
              >
                <span
                  class="flex size-10 items-center justify-center rounded-full bg-green-soft text-green-ink"
                >
                  @switch (item.icon) {
                    @case ('book') {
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
                <p class="mt-4 text-sm font-semibold">{{ item.label }}</p>
                <p class="mt-1 text-xs leading-5 text-muted">{{ item.note }}</p>
              </button>
            }
          </div>
          <p class="relative mt-4 px-2 text-sm leading-7 text-muted">
            {{ audiences[active()]!.detail }}
          </p>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly active = signal(0);

  protected readonly points = [
    'Enter your details once, instead of rewriting them for every application',
    'You check every line before a CV is treated as finished',
    'A version for one job is meant to leave your main details intact',
  ] as const;

  protected readonly audiences: readonly (Audience & { detail: string })[] = [
    {
      label: 'Students and attachments',
      note: 'No job required',
      icon: 'book',
      detail:
        'Lead with your course, projects, and what you are learning. An employer can see potential without a made-up work history.',
    },
    {
      label: 'Recent graduates',
      note: 'Your first full role',
      icon: 'grad',
      detail:
        'Put your qualification, and any real internship or project, where a recruiter will see it first.',
    },
    {
      label: 'People in work',
      note: 'A stronger next role',
      icon: 'work',
      detail:
        'Keep the jobs you have done in one place, then shape a CV for the role you want next.',
    },
    {
      label: 'Changing careers',
      note: 'A new direction',
      icon: 'change',
      detail:
        'Show the skills that carry over. Be clear about the move, and do not invent experience in the new field.',
    },
  ];
}
