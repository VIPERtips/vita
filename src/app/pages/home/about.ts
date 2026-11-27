import { Component } from '@angular/core';
import { Section } from '../../shared/ui/section';

@Component({
  selector: 'app-about',
  imports: [Section],
  template: `
    <section
      appSection
      tone="surface"
      id="about"
      class="scroll-mt-28"
      aria-labelledby="about-heading"
    >
      <div class="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p class="text-sm font-semibold tracking-[0.16em] text-green-ink uppercase">
            Built for real applications
          </p>
          <h2 id="about-heading" class="type-title mt-4 text-balance">
            Career documents that stay true to your experience.
          </h2>
        </div>
        <div class="space-y-5 text-base leading-8 text-muted">
          <p>
            CV Studio is for students, attachment seekers, graduates, and professionals who need
            clear documents for real opportunities in Zimbabwe and beyond.
          </p>
          <p>
            You bring the facts. We help you organise them into a profile you can reuse, edit, and
            tailor — without inventing qualifications, employers, or achievements.
          </p>
          <p>
            Start with what you have. Review every line. Keep a master profile when you create
            versions for a specific vacancy.
          </p>
        </div>
      </div>
    </section>
  `,
})
export class About {}
