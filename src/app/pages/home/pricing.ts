import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCheck } from '@lucide/angular';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/ui/section';

interface Plan {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  cta: string;
  href: string;
  featured: boolean;
  features: readonly string[];
}

@Component({
  selector: 'app-pricing',
  imports: [Section, Button, RouterLink, LucideArrowRight, LucideCheck],
  template: `
    <section
      appSection
      tone="surface"
      id="pricing"
      class="relative scroll-mt-28 overflow-hidden !bg-transparent"
      aria-labelledby="pricing-heading"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-1/2 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_68%)]"
      ></div>

      <div class="relative mx-auto max-w-2xl text-center">
        <p class="type-kicker text-green-ink">A next step that makes sense</p>
        <h2 id="pricing-heading" class="type-title mt-4 text-balance">
          Invest in your future.<br class="hidden sm:block" />
          Not hidden fees.
        </h2>
        <p class="mx-auto mt-5 max-w-lg text-base leading-8 text-muted">
          Start free. Explore proposed paid options when you need more. Nothing here takes payment
          yet.
        </p>
      </div>

      <div class="relative mt-14 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-4">
        @for (plan of plans; track plan.name) {
          <article
            class="relative flex flex-col overflow-hidden rounded-[1.5rem] p-6 sm:p-7"
            [class]="
              plan.featured
                ? 'bg-navy-deep text-paper lg:-translate-y-3 lg:shadow-[0_24px_60px_-28px_rgba(7,17,38,0.55)]'
                : 'border border-line bg-paper/90'
            "
          >
            @if (plan.featured) {
              <div
                aria-hidden="true"
                class="auth-glow pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-[radial-gradient(circle,#36c66b44,transparent_70%)]"
              ></div>
              <div aria-hidden="true" class="surface-grid absolute inset-0 opacity-[0.08]"></div>
              <p class="relative type-kicker text-green-bright">Most useful next</p>
            } @else {
              <p class="type-kicker text-green-ink">{{ plan.name }}</p>
            }

            <div class="relative mt-5">
              @if (plan.featured) {
                <p class="font-display text-sm tracking-wide text-[#c8d4c4]">{{ plan.name }}</p>
              }
              <p
                class="mt-1 font-display text-[2rem] leading-none tracking-tight sm:text-[2.25rem]"
                [class]="plan.featured ? 'text-paper' : 'text-navy'"
              >
                {{ plan.price }}
              </p>
              <p
                class="mt-2 text-sm"
                [class]="plan.featured ? 'text-[#c8d4c4]' : 'text-muted'"
              >
                {{ plan.cadence }}
              </p>
              <p
                class="mt-4 text-sm leading-7"
                [class]="plan.featured ? 'text-[#c8d4c4]' : 'text-muted'"
              >
                {{ plan.blurb }}
              </p>
            </div>

            <ul class="relative mt-7 flex-1 space-y-3">
              @for (feature of plan.features; track feature) {
                <li class="flex items-start gap-3 text-sm leading-6">
                  <span
                    class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full"
                    [class]="plan.featured ? 'bg-green text-navy' : 'bg-green-soft text-green-ink'"
                  >
                    <svg lucideCheck aria-hidden="true" [size]="12"></svg>
                  </span>
                  <span [class]="plan.featured ? 'text-[#e8f0e6]' : 'text-ink'">{{ feature }}</span>
                </li>
              }
            </ul>

            <a
              appButton
              class="relative mt-8 w-full"
              [variant]="plan.featured ? 'primary' : 'secondary'"
              [routerLink]="plan.href"
            >
              {{ plan.cta }}
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </article>
        }
      </div>

      <p class="relative mx-auto mt-10 max-w-xl text-center text-sm leading-7 text-muted">
        Design preview only. Paid plans, AI, and checkout are not connected. No payment will be
        taken. Prices are hypotheses for validation — not commitments.
      </p>
    </section>
  `,
})
export class Pricing {
  protected readonly plans: readonly Plan[] = [
    {
      name: 'Free',
      price: '$0',
      cadence: 'to get started',
      blurb: 'Enough to shape a truthful first draft and see the workflow.',
      cta: 'Start for free',
      href: '/start',
      featured: false,
      features: [
        'One career profile',
        'Basic CV templates',
        'Live editing & preview',
        'Browser PDF printing',
      ],
    },
    {
      name: 'Application bundle',
      price: '$2',
      cadence: 'proposed · one-off',
      blurb: 'When one vacancy needs a focused CV, letter, and email together.',
      cta: 'Preview the workspace',
      href: '/start',
      featured: true,
      features: [
        'Job-tailored CV',
        'Matching cover letter',
        'Application email',
        'No recurring commitment',
      ],
    },
    {
      name: 'Plus',
      price: '$5',
      cadence: 'proposed · month',
      blurb: 'For people applying often who want room to iterate.',
      cta: 'Explore Plus preview',
      href: '/sign-up',
      featured: false,
      features: [
        'More monthly generations',
        'All standard templates',
        'Multiple saved versions',
        'PDF & DOCX planned',
      ],
    },
  ];
}
