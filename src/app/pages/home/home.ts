import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCheck } from '@lucide/angular';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/ui/section';
import { About } from './about';
import { Faq } from './faq';
import { HeroPreview } from './hero-preview';
import { HowItWorks } from './how-it-works';
import { Pricing } from './pricing';

interface Highlight {
  title: string;
  text: string;
}

interface StartPath {
  id: 'education' | 'projects' | 'experience';
  title: string;
  text: string;
}

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    Button,
    Section,
    HeroPreview,
    HowItWorks,
    About,
    Pricing,
    Faq,
    LucideArrowRight,
    LucideCheck,
  ],
  template: `
    <section
      appSection
      tone="surface"
      class="relative overflow-hidden !bg-transparent !py-8 sm:!py-10 lg:!py-12 min-h-[60vh]"
      aria-labelledby="hero-heading"
    >
      <div
        class="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 xl:grid-cols-[1fr_1fr] xl:gap-10"
      >
        <div class="animate-rise relative z-10 max-w-2xl">
          <h1
            id="hero-heading"
            class="type-display max-w-[12ch] text-balance text-navy"
          >
            You have a story.
            <br />
            Make it
            <span class="relative inline-block text-green">
              count.
              <svg
                viewBox="0 0 250 14"
                class="hero-underline absolute -bottom-1 left-0 h-3 w-full sm:-bottom-2 sm:h-3.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10C70 0 160 0 245 5"
                  stroke="#16a34a"
                  stroke-width="5"
                  stroke-linecap="round"
                />
              </svg>
            </span>
          </h1>

          <p class="mt-5 max-w-[34rem] text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Turn your education, projects and experience into a clear,
            professional CV. Edit it whenever you like and download it as a PDF.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <a appButton size="lg" routerLink="/start" class="group">
              Build my CV
              <svg
                lucideArrowRight
                aria-hidden="true"
                [size]="18"
                class="transition-transform duration-200 group-hover:translate-x-1"
              ></svg>
            </a>

            <a
              appButton
              variant="secondary"
              size="lg"
              href="/#how-it-works"
              class="group"
            >
              <span
                class="mr-1 flex size-7 items-center justify-center rounded-full border border-green/30 transition-colors group-hover:bg-green-soft"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-3.5"
                  aria-hidden="true"
                >
                  <path d="M8 5.5v13L18 12 8 5.5Z" />
                </svg>
              </span>
              See how it works
            </a>
          </div>

        </div>

        <app-hero-preview class="animate-rise-delay relative z-10 block" />
      </div>
    </section>

    <app-how-it-works />
    <app-about />
    <app-pricing />
    <app-faq />

    <section class="relative px-5 pb-10 sm:px-10 sm:pb-14" aria-labelledby="next-heading">
      <div
        class="relative mx-auto grid max-w-[80rem] overflow-hidden rounded-[2rem] bg-navy-deep lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div
          aria-hidden="true"
          class="surface-grid pointer-events-none absolute inset-0 opacity-[0.08]"
        ></div>

        <div class="relative px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <h2 id="next-heading" class="type-title max-w-md text-balance text-paper">
            Start with what you have.
          </h2>

          <p class="mt-4 max-w-md text-base leading-7 text-[#c8d4c4]">
            Education, projects or work experience. Pick the path that fits
            where you are and build a CV that points to where you are going.
          </p>

          <div class="mt-7 flex flex-wrap gap-3">
            <a appButton size="lg" routerLink="/start">
              Start creating my CV
              <svg lucideArrowRight aria-hidden="true" [size]="18"></svg>
            </a>

            <a
              appButton
              variant="secondary"
              size="lg"
              class="!border-white/20 !bg-transparent !text-paper hover:!bg-white/10"
              routerLink="/sign-up"
            >
              Create account
            </a>
          </div>
        </div>

        <ul
          class="relative flex flex-col justify-center divide-y divide-white/10 border-t border-white/10 px-6 py-3 sm:px-10 lg:border-l lg:border-t-0 lg:px-10"
        >
          @for (path of paths; track path.id) {
            <li class="flex items-start gap-4 py-5">
              <span
                class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-green-bright"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-5"
                  aria-hidden="true"
                >
                  @switch (path.id) {
                    @case ('education') {
                      <path
                        d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
                      ></path>
                      <path d="M22 10v6"></path>
                      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                    }
                    @case ('projects') {
                      <path
                        d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
                      ></path>
                    }
                    @default {
                      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                      <rect width="20" height="14" x="2" y="6" rx="2"></rect>
                    }
                  }
                </svg>
              </span>

              <div>
                <p class="text-base font-semibold text-paper">{{ path.title }}</p>
                <p class="mt-1 text-sm leading-6 text-[#c8d4c4]">{{ path.text }}</p>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Home {


  protected readonly paths: readonly StartPath[] = [
    {
      id: 'education',
      title: 'Education first',
      text: 'For students and recent graduates. Lead with your studies.',
    },
    {
      id: 'projects',
      title: 'Projects first',
      text: 'For self-taught builders and career changers. Show what you have made.',
    },
    {
      id: 'experience',
      title: 'Experience first',
      text: 'For people with a work history. Lead with your roles and results.',
    },
  ];
}