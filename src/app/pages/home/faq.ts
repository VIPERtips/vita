import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucidePlus } from '@lucide/angular';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/ui/section';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  imports: [Section, LucidePlus, LucideArrowRight, Button, RouterLink],
  template: `
    <section
      appSection
      tone="paper"
      id="faq"
      class="relative scroll-mt-28 overflow-hidden"
      aria-labelledby="faq-heading"
    >
      <div class="relative grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div class="relative">
          <div
            aria-hidden="true"
            class="mb-8 overflow-hidden rounded-[1.5rem] bg-navy-deep p-8 text-paper"
          >
            <div class="surface-grid absolute inset-0 opacity-[0.1]"></div>
            <div
              aria-hidden="true"
              class="auth-glow pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,#36c66b55,transparent_70%)]"
            ></div>
            <p class="relative type-kicker text-green-bright">Still deciding?</p>
            <p class="relative mt-5 font-display text-3xl leading-tight tracking-tight">
              Start a draft first. Create an account when you are ready to keep it.
            </p>
            <a appButton size="lg" class="relative mt-8" routerLink="/start">
              Build my CV
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </div>

          <p class="type-kicker text-green-ink">A little more clarity</p>
          <h2 id="faq-heading" class="type-title mt-4 text-balance">
            Good questions. Honest answers.
          </h2>
        </div>

        <div>
          @for (item of items; track item.question; let i = $index) {
            <details class="group border-b border-navy/10">
              <summary
                class="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-semibold tracking-tight marker:content-none [&::-webkit-details-marker]:hidden"
              >
                <span class="flex items-start gap-4">
                  <span class="font-display text-lg text-green tabular-nums">
                    {{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}
                  </span>
                  {{ item.question }}
                </span>
                <svg
                  lucidePlus
                  aria-hidden="true"
                  class="mt-1 shrink-0 text-green-ink transition-transform duration-300 group-open:rotate-45"
                  [size]="18"
                ></svg>
              </summary>
              <p class="animate-rise pb-6 pl-12 pr-8 text-sm leading-7 text-muted">
                {{ item.answer }}
              </p>
            </details>
          }
        </div>
      </div>
    </section>
  `,
})
export class Faq {
  protected readonly items: readonly FaqItem[] = [
    {
      question: 'Can I start without an account?',
      answer:
        'Yes. Use Start a CV to choose your path and add basics without signing in. Create an account when you want to keep your work across devices.',
    },
    {
      question: 'What if I don’t have work experience?',
      answer:
        'Start with education, coursework, projects, volunteering, and skills you can support. You are never required to invent employment history.',
    },
    {
      question: 'Will CV Studio invent information about me?',
      answer:
        'No. Your confirmed details should be the source of truth. Review every suggested line and only keep facts you can support.',
    },
    {
      question: 'How do I sign in?',
      answer:
        'Sign in with email through Clerk, or use Google or LinkedIn when those connections are enabled for this app.',
    },
    {
      question: 'Is my information saved?',
      answer:
        'Guest progress on /start stays in this browser session only. Signed-in accounts are handled by Clerk. Broader document storage comes in a later phase.',
    },
  ];
}
