import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCheck, LucideCirclePlay } from '@lucide/angular';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/ui/section';
import { About } from './about';
import { Faq } from './faq';
import { HeroPreview } from './hero-preview';
import { HowItWorks } from './how-it-works';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    Button,
    Section,
    HeroPreview,
    HowItWorks,
    About,
    Faq,
    LucideArrowRight,
    LucideCheck,
    LucideCirclePlay,
  ],
  template: `
    <section
      appSection
      tone="surface"
      class="relative overflow-hidden lg:min-h-[calc(100dvh-5rem)] lg:py-16"
      aria-labelledby="hero-heading"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-4 -right-24 h-[520px] w-[640px] rounded-full bg-[radial-gradient(ellipse,#dcebd1_0%,#eaf1e180,transparent_70%)]"
      ></div>

      <div class="relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8 xl:gap-12">
        <div class="animate-rise max-w-xl">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-line-strong bg-green-soft px-3 py-2 text-xs font-semibold tracking-wider text-green-ink uppercase"
          >
            <span class="size-1.5 rounded-full bg-green" aria-hidden="true"></span>
            Your story. Your next opportunity.
          </span>

          <h1 id="hero-heading" class="type-display mt-7 text-balance">
            You have a story.<br />
            Make it
            <span class="relative inline-block text-green">
              count.
              <svg
                viewBox="0 0 250 14"
                class="hero-underline absolute -bottom-2 left-0 h-3.5 w-full sm:-bottom-3 sm:h-4"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10C70 0 160 0 245 5"
                  stroke="#89bd71"
                  stroke-width="5"
                  stroke-linecap="round"
                />
              </svg>
            </span>
          </h1>

          <p class="mt-8 max-w-[28rem] text-base leading-8 text-muted sm:text-lg">
            Turn your experience into a CV that opens the conversation. One career profile.
            Documents you can edit. A clearer next step.
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <a appButton size="lg" routerLink="/start">
              Build my CV
              <svg lucideArrowRight aria-hidden="true" [size]="18"></svg>
            </a>
            <a appButton variant="secondary" size="lg" href="/#how-it-works">
              <svg lucideCirclePlay aria-hidden="true" [size]="18"></svg>
              See how it works
            </a>
          </div>

          <ul class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <li class="inline-flex items-center gap-1.5">
              <svg lucideCheck aria-hidden="true" class="text-green-ink" [size]="15"></svg>
              No card required
            </li>
            <li class="inline-flex items-center gap-1.5">
              <svg lucideCheck aria-hidden="true" class="text-green-ink" [size]="15"></svg>
              Start without an account
            </li>
          </ul>
        </div>

        <app-hero-preview class="animate-rise-delay" />
      </div>
    </section>

    <app-how-it-works />
    <app-about />
    <app-faq />

    <section appSection tone="mist" aria-labelledby="next-heading">
      <div class="mx-auto max-w-2xl text-center">
        <h2 id="next-heading" class="type-title text-balance">Ready when you are.</h2>
        <p class="mx-auto mt-4 max-w-lg text-base leading-8 text-muted">
          Start with what you have. Education, projects, or full experience — you choose the first
          step.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <a appButton size="lg" routerLink="/start">
            Start creating my CV
            <svg lucideArrowRight aria-hidden="true" [size]="18"></svg>
          </a>
          <a appButton variant="secondary" size="lg" routerLink="/sign-up">Create account</a>
        </div>
      </div>
    </section>
  `,
})
export class Home {}
