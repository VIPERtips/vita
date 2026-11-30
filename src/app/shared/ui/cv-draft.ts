import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import type { CvDocument } from '../draft/draft';
import type { CvPaperVariant } from './cv-paper';

@Component({
  selector: 'app-cv-draft',
  imports: [NgTemplateOutlet],
  host: { class: 'block min-w-0' },
  template: `
    <article [class]="frame()" aria-label="Draft CV">
      @if (variant() === 1) {
        <div class="grid lg:grid-cols-[13.5rem_minmax(0,1fr)]">
          <aside class="bg-[#172b3c] px-5 py-6 text-white sm:px-6 lg:py-8">
            <p class="text-xl font-extrabold tracking-tight break-words">{{ document().name }}</p>
            <p class="mt-2 text-xs font-semibold tracking-[0.14em] text-[#a9d5c2] uppercase break-words">{{ document().role }}</p>
            @if (document().contact) {
              <p class="mt-4 text-sm leading-6 break-words text-white/80">{{ document().contact }}</p>
            }
            @if (document().skills.length) {
              <h3 class="mt-6 text-xs font-bold tracking-[0.16em] text-[#a9d5c2] uppercase">Skills</h3>
              <ul class="mt-3 flex flex-wrap gap-1.5">
                @for (skill of document().skills; track skill) {
                  <li class="rounded-full bg-white/10 px-2.5 py-1 text-xs break-words">{{ skill }}</li>
                }
              </ul>
            }
          </aside>
          <div class="min-w-0 px-5 py-6 sm:px-8 sm:py-8">
            <ng-container [ngTemplateOutlet]="body" />
          </div>
        </div>
      } @else {
        <div class="px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
          <header [class]="variant() === 4 ? 'border-b border-[#e7e1d6] pb-5' : ''">
            <h2 [class]="variant() === 4 ? 'font-display text-3xl break-words text-[#172033] sm:text-4xl' : 'text-2xl font-extrabold tracking-tight break-words text-[#172033] sm:text-3xl'">
              {{ document().name }}
            </h2>
            <p class="mt-2 text-xs font-semibold tracking-[0.14em] text-[#078353] uppercase break-words">{{ document().role }}</p>
            @if (document().contact) {
              <p class="mt-2 text-sm break-words text-[#657084]">{{ document().contact }}</p>
            }
          </header>
          <div class="mt-6 min-w-0">
            <ng-container [ngTemplateOutlet]="body" />
          </div>
        </div>
      }

      <ng-template #body>
        @if (document().summary) {
          <section>
            <h3 [class]="heading()">{{ variant() === 2 ? 'Introduction' : 'Profile' }}</h3>
            <p class="mt-2 text-sm leading-6 break-words text-[#566174]">{{ document().summary }}</p>
          </section>
        }
        @for (section of sections(); track section.title) {
          <section class="mt-6">
            <h3 [class]="heading()">{{ section.title }}</h3>
            <div class="mt-3 grid gap-4">
              @for (item of section.items; track item.title + item.organisation) {
                <div class="min-w-0">
                  <div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                    <h4 class="min-w-0 text-sm font-bold break-words text-[#172033]">{{ item.title }}</h4>
                    @if (item.dates) {
                      <p class="shrink-0 text-xs text-[#7c8798]">{{ item.dates }}</p>
                    }
                  </div>
                  @if (item.organisation) {
                    <p class="text-sm break-words text-[#078353]">{{ item.organisation }}</p>
                  }
                  @if (item.detail) {
                    <p class="mt-1 text-sm leading-6 break-words text-[#667085]">{{ item.detail }}</p>
                  }
                </div>
              }
            </div>
          </section>
        }
        @if (showSkillsInMain() && document().skills.length) {
          <section class="mt-6">
            <h3 [class]="heading()">Skills</h3>
            <ul class="mt-2 flex flex-wrap gap-2">
              @for (skill of document().skills; track skill) {
                <li class="rounded-full bg-[#f3f7f4] px-2.5 py-1 text-xs text-[#334155]">{{ skill }}</li>
              }
            </ul>
          </section>
        }
      </ng-template>
    </article>
  `,
})
export class CvDraft {
  readonly document = input.required<CvDocument>();
  readonly variant = input<CvPaperVariant>(0);

  protected readonly frame = computed(() => {
    const base = 'overflow-hidden rounded-[1.15rem] bg-white text-[#172033] shadow-[0_18px_50px_-28px_rgba(11,23,56,0.45)] break-words';
    if (this.variant() === 4) {
      return `${base} bg-[#fbfaf7]`;
    }
    if (this.variant() === 3) {
      return `${base} text-[0.95rem]`;
    }
    return base;
  });

  protected readonly sections = computed(() => {
    const document = this.document();
    const experience = block('Experience', document.experience);
    const education = block('Education', document.education);
    const projects = block(
      'Projects',
      document.projects.map((item) => ({ ...item, organisation: '', dates: '' })),
    );
    if (this.variant() === 2) {
      return [education, projects, experience].filter((section) => section.items.length > 0);
    }
    return [experience, education, projects].filter((section) => section.items.length > 0);
  });

  protected showSkillsInMain(): boolean {
    return this.variant() !== 1;
  }

  protected heading(): string {
    return 'text-[0.68rem] font-bold tracking-[0.16em] text-[#087b50] uppercase';
  }
}

function block(
  title: string,
  items: { title: string; organisation: string; dates: string; detail: string }[],
) {
  return { title, items };
}
