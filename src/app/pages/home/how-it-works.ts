import { Component, signal } from '@angular/core';
import { LucidePlay } from '@lucide/angular';
import { Section } from '../../shared/ui/section';

interface Step {
  number: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-how-it-works',
  imports: [Section, LucidePlay],
  template: `
    <section
      appSection
      tone="paper"
      id="how-it-works"
      class="scroll-mt-28 !bg-transparent !pt-8"
      aria-labelledby="how-heading"
    >
      <div class="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p class="type-kicker text-green-ink">How it works</p>
          <h2 id="how-heading" class="type-title mt-3 text-balance">
            From your details to a CV.
          </h2>
          <p class="mt-4 max-w-lg text-base leading-8 text-muted">
            Three steps, and you can follow them today. A video will show the same path later.
            Nothing plays until you press the button.
          </p>

          <div class="relative mt-6 overflow-hidden rounded-[1.5rem] bg-navy-deep text-paper">
            <div aria-hidden="true" class="surface-grid absolute inset-0 opacity-[0.12]"></div>
            <div class="relative flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
              @if (!started()) {
                <button
                  type="button"
                  class="inline-flex size-16 items-center justify-center rounded-full bg-green text-white transition-colors hover:bg-green-dark cursor-pointer"
                  (click)="started.set(true)"
                >
                  <svg lucidePlay aria-hidden="true" [size]="26"></svg>
                  <span class="sr-only">Play the walkthrough</span>
                </button>
                <p class="mt-5 max-w-sm text-sm leading-6 text-[#c8d4c4]">
                  Press play if you want to check for the video. The three steps on this page are the guide for now.
                </p>
              } @else {
                <p class="font-display text-3xl tracking-tight">The video is not ready yet.</p>
                <p class="mt-3 max-w-sm text-sm leading-6 text-[#c8d4c4]">
                  You pressed play. There is nothing to watch yet. Follow the three steps on this page.
                </p>
                <button
                  type="button"
                  class="mt-6 text-sm font-semibold text-green-bright"
                  (click)="started.set(false)"
                >
                  Close
                </button>
              }
            </div>
          </div>
        </div>

        <ol class="space-y-6">
          @for (step of steps; track step.number) {
            <li class="flex gap-4">
              <span class="font-display text-2xl text-green">{{ step.number }}</span>
              <div>
                <h3 class="text-lg font-semibold tracking-tight">{{ step.title }}</h3>
                <p class="mt-1 text-sm leading-7 text-muted">{{ step.text }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class HowItWorks {
  protected readonly started = signal(false);
  protected readonly steps: readonly Step[] = [
    {
      number: '01',
      title: 'Write your details once',
      text: 'Add study, projects, jobs, or volunteering. Only include what you could explain in an interview.',
    },
    {
      number: '02',
      title: 'Choose a layout',
      text: 'Pick a page for a first job, a technical role, or a shorter application.',
    },
    {
      number: '03',
      title: 'Reuse it next time',
      text: 'The next role should start from these details, not a blank page. Saving that profile to an account comes later.',
    },
  ];
}
