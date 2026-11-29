import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideChevronDown } from '@lucide/angular';
import { Button } from '../../shared/ui/button';
import { HeroSheets } from './hero-sheets';
import { HowItWorks } from './how-it-works';
import { TemplateFan } from './template-fan';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Button, LucideArrowRight, LucideChevronDown, HeroSheets, TemplateFan, HowItWorks],
  template: `
    <section
      class="flex min-h-[calc(100dvh-4.95rem)] flex-col px-5 pt-6 pb-4 sm:px-8 sm:pt-8"
      aria-labelledby="hero-heading"
    >
      <div class="mx-auto grid w-full max-w-[80rem] flex-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <div class="animate-rise max-w-xl">
          <p class="type-kicker text-green-ink">For your next application</p>
          <h1 id="hero-heading" class="type-display mt-4 text-balance text-navy">
            Your experience. <span class="text-green">A CV that gets noticed.</span>
          </h1>
          <p class="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">
            Add your education, projects, and work once. Vita helps you turn that into a
            professional CV you can adapt when a new opportunity comes up.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a appButton size="lg" routerLink="/start" class="!rounded-full">
              Build my CV
              <svg lucideArrowRight aria-hidden="true" [size]="18"></svg>
            </a>
            <a
              appButton
              variant="secondary"
              size="lg"
              class="!rounded-full"
              routerLink="/"
              fragment="how-it-works"
            >
              See how it works
            </a>
          </div>
        </div>

        <app-hero-sheets class="animate-rise-delay block" />
      </div>

      <a
        class="group mx-auto mt-6 flex w-fit shrink-0 flex-col items-center gap-1.5 text-center no-underline"
        routerLink="/"
        fragment="layouts"
      >
        <p class="type-kicker text-green-ink">Keep going</p>
        <p class="font-display text-3xl tracking-tight text-navy sm:text-4xl">See the CV layouts</p>
        <p class="max-w-md text-sm leading-6 text-muted">
          Five designs, one sample profile. Yours will use your own details.
        </p>
        <svg
          lucideChevronDown
          aria-hidden="true"
          class="mt-1 text-green transition-transform duration-300 group-hover:translate-y-1"
          [size]="22"
        ></svg>
      </a>
    </section>

    <app-template-fan />
    <app-how-it-works />
  `,
})
export class Home {}
