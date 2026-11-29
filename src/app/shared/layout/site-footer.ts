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
              Save your career details once, then create a CV for the next role you want.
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
          <span>© {{ year }} Vita</span>
          <span>Privacy and Terms are drafts, not final legal text.</span>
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
      question: 'How do I create a CV?',
      answer:
        'Choose Build my CV, pick the situation that fits you, and add the name that should appear on the page. You can choose a layout first from Templates. The editor for the full document is not ready yet.',
    },
    {
      question: 'What if I have no work experience?',
      answer:
        'Start as a student, attachment seeker, or recent graduate. Use your studies, projects, and volunteering. You do not need to invent a job.',
    },
    {
      question: 'Can I edit the CV?',
      answer:
        'Not in this preview. You can set your situation, name, target role, and layout. When the editor is ready, you will be able to change the wording yourself.',
    },
    {
      question: 'Is my information saved?',
      answer:
        'A guest draft stays in this browser until you refresh or close the tab. An account lets you sign in. Vita does not store your CV on a server yet.',
    },
    {
      question: 'Who can see what I type?',
      answer:
        'Guest details stay on your device for that visit. Sign-in is handled by Clerk if you create an account. We do not sell your CV. The Privacy page explains this draft.',
    },
    {
      question: 'Do I have to pay?',
      answer:
        'No. Browsing layouts and starting a draft are free. The prices you see are proposals for a later one-time pack and a monthly plan. Nothing is charged now.',
    },
    {
      question: 'Can I tailor a CV for each job?',
      answer:
        'That is the aim: keep your details, then adjust a version for a specific role. Tailoring a copy for one vacancy is not available in this preview yet.',
    },
  ];
}
