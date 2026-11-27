import { Component } from '@angular/core';
import { LucidePlus } from '@lucide/angular';
import { Section } from '../../shared/ui/section';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  imports: [Section, LucidePlus],
  template: `
    <section appSection tone="paper" id="faq" class="scroll-mt-28" aria-labelledby="faq-heading">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="text-sm font-semibold tracking-[0.16em] text-green-ink uppercase">
            A little more clarity
          </p>
          <h2 id="faq-heading" class="type-title mt-4 text-balance">
            Good questions. Honest answers.
          </h2>
        </div>

        <div>
          @for (item of items; track item.question) {
            <details
              class="group border-b border-line px-1 open:bg-green-soft/40 open:px-4 open:rounded-panel"
            >
              <summary
                class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold marker:content-none [&::-webkit-details-marker]:hidden"
              >
                {{ item.question }}
                <svg
                  lucidePlus
                  aria-hidden="true"
                  class="shrink-0 transition-transform group-open:rotate-45"
                  [size]="18"
                ></svg>
              </summary>
              <p class="pb-6 pr-8 text-sm leading-7 text-muted">{{ item.answer }}</p>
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
        'Sign in with email through Clerk, or use Google or LinkedIn when those connections are enabled in the Clerk dashboard for this app.',
    },
    {
      question: 'Is my information saved?',
      answer:
        'Guest progress on /start stays in this browser session only. Signed-in accounts are handled by Clerk. Broader document storage comes in a later phase.',
    },
  ];
}
