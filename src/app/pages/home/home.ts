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
    <section class="px-5 py-8 sm:px-8 sm:py-12" aria-labelledby="hero-heading">
      <div class="mx-auto grid w-full max-w-[80rem] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <div class="animate-rise max-w-xl">
          <p class="type-kicker text-green-ink">One career profile</p>
          <h1 id="hero-heading" class="type-display mt-4 text-balance text-navy">
            CVs that fit <span class="text-green">the role.</span>
          </h1>
          <p class="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">
            Keep education, projects, and experience in one place. Shape a CV for each application
            from facts you can support.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a appButton size="lg" routerLink="/start" class="!rounded-full">
              Build your profile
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
              Explore how it works
            </a>
          </div>
        </div>

        <app-hero-sheets class="animate-rise-delay block" />
      </div>

      <a
        class="group mx-auto mt-10 flex w-fit flex-col items-center gap-2 text-center no-underline sm:mt-14"
        routerLink="/"
        fragment="layouts"
      >
        <p class="type-kicker text-green-ink">Keep going</p>
        <p class="font-display text-3xl tracking-tight text-navy sm:text-4xl">Scroll to the layouts</p>
        <p class="max-w-md text-sm leading-6 text-muted">
          The same sample profile, shown as five different pages.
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
