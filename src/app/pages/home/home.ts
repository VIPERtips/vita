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
      class="relative overflow-hidden !bg-transparent lg:min-h-[calc(100dvh-5rem)] lg:py-20"
      aria-labelledby="hero-heading"
    >
      <div class="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8 xl:gap-16">
        <div class="animate-rise max-w-xl">
          <p class="type-kicker text-green-ink">Zimbabwe-first career documents</p>

          <h1 id="hero-heading" class="type-display mt-6 text-balance">
            You have a story.<br />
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
                  stroke="#89bd71"
                  stroke-width="5"
                  stroke-linecap="round"
                />
              </svg>
            </span>
          </h1>

          <p class="mt-8 max-w-[28rem] text-lg leading-8 text-muted">
            Turn experience you already have into a CV you can edit, trust, and reuse — without
            inventing a single fact.
          </p>

          <div class="mt-9 flex flex-wrap gap-3">
            <a appButton size="lg" routerLink="/start">
              Build my CV
              <svg lucideArrowRight aria-hidden="true" [size]="18"></svg>
            </a>
            <a appButton variant="secondary" size="lg" href="/#how-it-works">See how it works</a>
          </div>

          <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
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
    <app-pricing />
    <app-faq />

    <section
      class="relative overflow-hidden px-5 py-20 sm:px-10 sm:py-28"
      aria-labelledby="next-heading"
    >
      <div
        class="relative mx-auto grid max-w-[80rem] overflow-hidden rounded-[2rem] bg-navy-deep lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div class="relative px-8 py-16 sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            class="auth-glow pointer-events-none absolute -top-16 left-8 h-56 w-56 rounded-full bg-[radial-gradient(circle,#36c66b44,transparent_70%)]"
          ></div>
          <div aria-hidden="true" class="surface-grid absolute inset-0 opacity-[0.08]"></div>
          <div class="relative">
            <p class="type-kicker text-green-bright">Ready when you are</p>
            <h2 id="next-heading" class="type-title mt-4 max-w-md text-balance text-paper">
              Start with what you have.
            </h2>
            <p class="mt-5 max-w-md text-base leading-8 text-[#c8d4c4]">
              Education, projects, or full experience — choose a path and build from there.
            </p>
            <div class="mt-9 flex flex-wrap gap-3">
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
        </div>

        <div
          class="relative hidden min-h-[20rem] items-center justify-center overflow-hidden border-t border-white/10 lg:flex lg:border-t-0 lg:border-l"
          aria-hidden="true"
        >
          <div class="surface-grid absolute inset-0 opacity-[0.12]"></div>
          <div class="relative h-64 w-48">
            <div class="absolute inset-0 translate-x-4 translate-y-3 rounded-panel bg-white/10"></div>
            <div class="hero-paper absolute inset-0 rounded-panel bg-paper p-5 text-navy">
              <div class="h-2 w-16 rounded-full bg-green"></div>
              <div class="mt-4 space-y-2">
                <div class="h-2 w-full rounded-full bg-surface"></div>
                <div class="h-2 w-[85%] rounded-full bg-surface"></div>
                <div class="h-2 w-[70%] rounded-full bg-surface"></div>
              </div>
              <div class="mt-6 grid grid-cols-2 gap-2">
                <div class="h-16 rounded-md bg-green-soft"></div>
                <div class="h-16 rounded-md bg-surface"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Home {}
