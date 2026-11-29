import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Container } from '../ui/container';
import { Logo } from '../ui/logo';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Container, Logo],
  template: `
    <footer class="mt-8 border-t border-line bg-navy-deep text-paper">
      <app-container>
        <div class="grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <app-logo tone="light" />
            <p class="mt-4 max-w-xs text-sm leading-7 text-[#c8d4c4]">
              Career documents from experience you provide.
            </p>
            <nav aria-label="Footer" class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              @for (link of links; track link.href) {
                <a
                  class="inline-flex min-h-11 items-center text-[#d5e0d2] no-underline hover:text-green-bright"
                  [routerLink]="link.href"
                  [fragment]="link.fragment"
                >
                  {{ link.label }}
                </a>
              }
            </nav>
          </div>

          <div>
            <h2 class="text-sm font-semibold tracking-[0.14em] text-green-bright uppercase">FAQ</h2>
            <div class="mt-3">
              @for (item of faqs; track item.question) {
                <details class="group border-b border-white/10">
                  <summary
                    class="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium marker:content-none [&::-webkit-details-marker]:hidden"
                  >
                    {{ item.question }}
                    <span class="text-green-bright transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p class="pb-4 text-sm leading-7 text-[#c8d4c4]">{{ item.answer }}</p>
                </details>
              }
            </div>
          </div>
        </div>

        <div
          class="flex flex-wrap justify-between gap-3 border-t border-white/10 py-5 text-xs text-[#9aab98]"
        >
          <span>© {{ year }} Vita. Your story belongs to you.</span>
          <span>Privacy and Terms drafts await legal review.</span>
        </div>
      </app-container>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly year = new Date().getFullYear();
  protected readonly links = [
    { label: 'Templates', href: '/templates', fragment: undefined },
    { label: 'About us', href: '/about', fragment: undefined },
    { label: 'Pricing', href: '/pricing', fragment: undefined },
    { label: 'How it works', href: '/', fragment: 'how-it-works' },
    { label: 'Privacy', href: '/privacy', fragment: undefined },
    { label: 'Terms', href: '/terms', fragment: undefined },
  ] as const;

  protected readonly faqs: readonly FaqItem[] = [
    {
      question: 'Can I start without an account?',
      answer:
        'Yes. Build my CV lets you choose a path and add basics without signing in. Create an account when you want to keep your work across devices.',
    },
    {
      question: 'What if I don’t have work experience?',
      answer:
        'Start with education, coursework, projects, volunteering, and skills you can support. You are never required to invent employment history.',
    },
    {
      question: 'Will Vita invent information about me?',
      answer:
        'No. Your confirmed details should be the source of truth. Review every suggested line and only keep facts you can support.',
    },
    {
      question: 'Is my information saved?',
      answer:
        'Guest progress on the start flow stays in this browser session only. Signed-in accounts are handled by Clerk. Broader document storage comes in a later phase.',
    },
  ];
}
