import { Component } from '@angular/core';
import { LucideLayers, LucideSparkles, LucideUser } from '@lucide/angular';
import { Section } from '../../shared/ui/section';

interface Step {
  number: string;
  title: string;
  text: string;
  icon: 'user' | 'layers' | 'spark';
}

@Component({
  selector: 'app-how-it-works',
  imports: [Section, LucideUser, LucideLayers, LucideSparkles],
  template: `
    <section
      appSection
      tone="paper"
      id="how-it-works"
      class="scroll-mt-28"
      aria-labelledby="how-heading"
    >
      <div class="max-w-2xl">
        <p class="text-sm font-semibold tracking-[0.16em] text-green-ink uppercase">
          Less starting over. More moving forward.
        </p>
        <h2 id="how-heading" class="type-title mt-4 text-balance">
          From “where do I start?” to “ready to apply.”
        </h2>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        @for (step of steps; track step.number) {
          <article
            class="rounded-panel border border-line bg-gradient-to-br from-paper to-green-soft/60 p-6 transition-shadow hover:border-green/40 hover:shadow-[0_16px_36px_rgba(23,51,38,0.06)]"
          >
            <div class="flex items-center justify-between">
              <span
                class="flex size-12 items-center justify-center rounded-panel bg-green-soft text-green-ink"
              >
                @switch (step.icon) {
                  @case ('user') {
                    <svg lucideUser aria-hidden="true" [size]="22"></svg>
                  }
                  @case ('layers') {
                    <svg lucideLayers aria-hidden="true" [size]="22"></svg>
                  }
                  @case ('spark') {
                    <svg lucideSparkles aria-hidden="true" [size]="22"></svg>
                  }
                }
              </span>
              <span class="text-sm text-muted">{{ step.number }} /</span>
            </div>
            <h3 class="mt-6 text-xl font-semibold tracking-tight">{{ step.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-muted">{{ step.text }}</p>
          </article>
        }
      </div>
    </section>
  `,
})
export class HowItWorks {
  protected readonly steps: readonly Step[] = [
    {
      number: '01',
      icon: 'user',
      title: 'Bring your story together',
      text: 'Add education, projects, and experience you already have. Nothing invented.',
    },
    {
      number: '02',
      icon: 'layers',
      title: 'Give it the right shape',
      text: 'Pick a clean template and edit the wording while you watch a live preview.',
    },
    {
      number: '03',
      icon: 'spark',
      title: 'Make it relevant',
      text: 'Create a separate draft for a vacancy without overwriting your master CV.',
    },
  ];
}
