import { Component } from '@angular/core';
import { LucideFileText, LucidePencilLine, LucideTarget } from '@lucide/angular';
import { Section } from '../../shared/ui/section';

interface Step {
  number: string;
  title: string;
  text: string;
  icon: 'file' | 'edit' | 'target';
  visual: string;
}

@Component({
  selector: 'app-how-it-works',
  imports: [Section, LucideFileText, LucidePencilLine, LucideTarget],
  template: `
    <section
      appSection
      tone="paper"
      id="how-it-works"
      class="relative scroll-mt-28 overflow-hidden"
      aria-labelledby="how-heading"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-20 top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,#edf5e9,transparent_70%)]"
      ></div>

      <div class="relative max-w-2xl">
        <p class="type-kicker text-green-ink">How it works</p>
        <h2 id="how-heading" class="type-title mt-4 text-balance">
          From “where do I start?” to “ready to apply.”
        </h2>
      </div>

      <ol class="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
        @for (step of steps; track step.number) {
          <li class="group relative">
            <div
              class="relative overflow-hidden rounded-[1.5rem] bg-surface px-5 pb-6 pt-5 transition-transform duration-500 group-hover:-translate-y-1"
            >
              <div class="flex items-center justify-between">
                <span
                  class="flex size-11 items-center justify-center rounded-full bg-green-soft text-green-ink"
                >
                  @switch (step.icon) {
                    @case ('file') {
                      <svg lucideFileText aria-hidden="true" [size]="20"></svg>
                    }
                    @case ('edit') {
                      <svg lucidePencilLine aria-hidden="true" [size]="20"></svg>
                    }
                    @case ('target') {
                      <svg lucideTarget aria-hidden="true" [size]="20"></svg>
                    }
                  }
                </span>
                <span class="font-display text-3xl text-green/80">{{ step.number }}</span>
              </div>

              <div
                class="relative mt-6 h-28 overflow-hidden rounded-panel bg-paper"
                aria-hidden="true"
              >
                <div class="absolute inset-0 surface-grid opacity-40"></div>
                @switch (step.visual) {
                  @case ('profile') {
                    <div class="relative flex h-full items-end gap-2 p-4">
                      <div class="h-16 w-12 rounded-md bg-green-mist"></div>
                      <div class="mb-1 flex-1 space-y-2">
                        <div class="h-2 w-[75%] rounded-full bg-navy/80"></div>
                        <div class="h-1.5 w-1/2 rounded-full bg-line"></div>
                        <div class="h-1.5 w-full rounded-full bg-surface"></div>
                        <div class="h-1.5 w-[85%] rounded-full bg-surface"></div>
                      </div>
                    </div>
                  }
                  @case ('edit') {
                    <div class="relative flex h-full items-center justify-center gap-3 p-4">
                      <div class="h-20 w-14 -rotate-6 rounded-md border border-line bg-surface"></div>
                      <div class="h-20 w-14 rotate-3 rounded-md bg-navy p-2">
                        <div class="h-1.5 w-8 rounded-full bg-green"></div>
                        <div class="mt-2 space-y-1.5">
                          <div class="h-1 w-full rounded-full bg-white/30"></div>
                          <div class="h-1 w-[80%] rounded-full bg-white/30"></div>
                        </div>
                      </div>
                    </div>
                  }
                  @case ('tailor') {
                    <div class="relative flex h-full items-center justify-center p-4">
                      <svg viewBox="0 0 160 80" class="h-full w-full">
                        <path
                          class="auth-path"
                          d="M10 55 C 40 20, 70 70, 100 30 S 140 20, 150 45"
                          fill="none"
                          stroke="#1d9e50"
                          stroke-width="2"
                        />
                        <circle cx="100" cy="30" r="4" fill="#1d9e50" />
                        <rect x="118" y="18" width="28" height="36" rx="4" fill="#0b1738" />
                      </svg>
                    </div>
                  }
                }
              </div>

              <h3 class="mt-5 text-xl font-semibold tracking-tight">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-7 text-muted">{{ step.text }}</p>
            </div>
          </li>
        }
      </ol>
    </section>
  `,
})
export class HowItWorks {
  protected readonly steps: readonly Step[] = [
    {
      number: '01',
      icon: 'file',
      visual: 'profile',
      title: 'Bring your story together',
      text: 'Add education, projects, and experience you already have. Nothing invented.',
    },
    {
      number: '02',
      icon: 'edit',
      visual: 'edit',
      title: 'Give it the right shape',
      text: 'Pick a clean template and edit the wording while you watch a live preview.',
    },
    {
      number: '03',
      icon: 'target',
      visual: 'tailor',
      title: 'Make it relevant',
      text: 'Create a separate draft for a vacancy without overwriting your master CV.',
    },
  ];
}
