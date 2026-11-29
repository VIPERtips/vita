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
          <p class="type-kicker text-green-ink">See how it works</p>
          <h2 id="how-heading" class="type-title mt-3 text-balance">
            A short walkthrough, when you want it.
          </h2>
          <p class="mt-4 max-w-lg text-base leading-8 text-muted">
            The film stays still until you press play. For now this is a placeholder for the
            product walkthrough.
          </p>

          <div class="relative mt-6 overflow-hidden rounded-[1.5rem] bg-navy-deep text-paper">
            <div aria-hidden="true" class="surface-grid absolute inset-0 opacity-[0.12]"></div>
            <div class="relative flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
              @if (!started()) {
                <button
                  type="button"
                  class="inline-flex size-16 items-center justify-center rounded-full bg-green text-white transition-colors hover:bg-green-dark"
                  (click)="started.set(true)"
                >
                  <svg lucidePlay aria-hidden="true" [size]="26"></svg>
                  <span class="sr-only">Play walkthrough</span>
                </button>
                <p class="mt-5 max-w-sm text-sm leading-6 text-[#c8d4c4]">
                  Nothing plays on its own. Press play when you want the walkthrough.
                </p>
              } @else {
                <p class="font-display text-3xl tracking-tight">Walkthrough coming soon.</p>
                <p class="mt-3 max-w-sm text-sm leading-6 text-[#c8d4c4]">
                  This player opened because you pressed play. There is no video to start yet.
                </p>
                <button
                  type="button"
                  class="mt-6 text-sm font-semibold text-green-bright"
                  (click)="started.set(false)"
                >
                  Close preview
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
      title: 'Bring what you have',
      text: 'Education, projects, or roles. Nothing is invented for you.',
    },
    {
      number: '02',
      title: 'Shape the page',
      text: 'Pick a layout and edit the wording while you can still read every line.',
    },
    {
      number: '03',
      title: 'Keep a version',
      text: 'A later editor will tailor a copy for one vacancy without overwriting the master.',
    },
  ];
}
