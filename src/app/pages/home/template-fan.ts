import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideChevronLeft, LucideChevronRight, LucidePause, LucidePlay } from '@lucide/angular';
import { cvTemplates } from '../../shared/cv-templates';
import { Button } from '../../shared/ui/button';
import { CvPaper } from '../../shared/ui/cv-paper';

type FrameTier = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-template-fan',
  imports: [
    CvPaper,
    RouterLink,
    Button,
    LucideArrowRight,
    LucideChevronLeft,
    LucideChevronRight,
    LucidePause,
    LucidePlay,
  ],
  template: `
    <section
      id="layouts"
      class="flex min-h-[85dvh] scroll-mt-28 items-center overflow-x-clip px-5 py-16 sm:px-8 lg:min-h-[100dvh]"
      aria-labelledby="layouts-heading"
    >
      <div
        class="mx-auto grid w-full max-w-[90rem] items-center gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(16rem,22rem)] lg:gap-10"
        (pointerenter)="held.set(true)"
        (pointerleave)="held.set(false)"
        (focusin)="held.set(true)"
        (focusout)="held.set(false)"
      >
        <div
          class="relative mx-auto w-full min-w-0 overflow-x-clip"
          [style.height.px]="stageHeight()"
          role="region"
          aria-roledescription="carousel"
          aria-label="Sample CV templates"
        >
          @for (template of templates; track template.id; let i = $index) {
            <button
              type="button"
              class="group absolute top-4 left-1/2 origin-center overflow-hidden rounded-[1.15rem] border border-white bg-white shadow-[0_28px_60px_-32px_rgba(11,23,56,0.6)] transition-[transform,opacity] duration-700 ease-out"
              [style.transition]="pose(i).instant ? 'none' : null"
              [style.width.px]="frame().width"
              [style.height.px]="frame().height"
              [style.transform]="pose(i).transform"
              [style.z-index]="pose(i).z"
              [attr.aria-current]="pose(i).active ? 'true' : null"
              [attr.aria-label]="
                pose(i).active
                  ? template.name + ', showing. Activate to see the next design'
                  : 'Show ' + template.name
              "
              (mouseenter)="hover.set(i)"
              (mouseleave)="hover.set(-1)"
              (focus)="hover.set(i)"
              (blur)="hover.set(-1)"
              (click)="choose(i)"
            >
              <span class="block h-full w-full overflow-hidden">
                <span
                  class="block h-[720px] w-[500px] origin-top-left"
                  [style.transform]="'scale(' + frame().scale + ')'"
                >
                  <app-cv-paper [variant]="template.variant" />
                </span>
              </span>
            </button>
          }
        </div>

        <div class="relative z-10 mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:py-6">
          <p class="type-kicker text-green-ink">Same profile, different page</p>
          <h2 id="layouts-heading" class="type-title mt-3 text-balance">
            Look through the layouts.
          </h2>
          <p class="mt-4 text-base leading-7 text-muted">
            Five ways to present one career story. Hover a sheet, or use the controls. The front
            page is a sample — you replace it with your own facts.
          </p>

          <p class="mt-6" aria-live="polite">
            <span class="block text-lg font-semibold tracking-tight">{{ current().name }}</span>
            <span class="mt-1 block text-sm leading-6 text-muted">{{ current().summary }}</span>
          </p>

          <div class="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-navy transition-colors hover:border-green hover:text-green-ink"
              aria-label="Previous template"
              (click)="step(-1)"
            >
              <svg lucideChevronLeft aria-hidden="true" [size]="18"></svg>
            </button>
            <button
              type="button"
              class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-navy transition-colors hover:border-green hover:text-green-ink"
              aria-label="Next template"
              (click)="step(1)"
            >
              <svg lucideChevronRight aria-hidden="true" [size]="18"></svg>
            </button>
            @if (motion()) {
              <button
                type="button"
                class="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-navy transition-colors hover:border-green hover:text-green-ink"
                [attr.aria-pressed]="stopped()"
                [attr.aria-label]="stopped() ? 'Resume automatic rotation' : 'Pause automatic rotation'"
                (click)="stopped.update((value) => !value)"
              >
                @if (stopped()) {
                  <svg lucidePlay aria-hidden="true" [size]="16"></svg>
                } @else {
                  <svg lucidePause aria-hidden="true" [size]="16"></svg>
                }
              </button>
            }
          </div>

          <div class="mt-7 flex flex-wrap gap-3">
            <a appButton routerLink="/templates">
              Explore templates
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
            <a appButton variant="secondary" routerLink="/start">Build your profile</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TemplateFan {
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly templates = cvTemplates;
  protected readonly active = signal(0);
  protected readonly hover = signal(-1);
  protected readonly held = signal(false);
  protected readonly stopped = signal(false);
  protected readonly motion = signal(false);
  protected readonly tier = signal<FrameTier>('lg');
  private readonly from = signal(0);

  protected readonly current = computed(() => this.templates[this.active()]!);
  protected readonly frame = computed(() => {
    const frames = {
      sm: { width: 220, height: 316, scale: 0.44, spread: 64, rotate: 5 },
      md: { width: 320, height: 461, scale: 0.64, spread: 108, rotate: 5 },
      lg: { width: 420, height: 605, scale: 0.84, spread: 150, rotate: 5 },
    };
    return frames[this.tier()];
  });
  protected readonly stageHeight = computed(() => this.frame().height + 56);

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const queries: Array<[FrameTier, string]> = [
      ['lg', '(min-width: 1024px)'],
      ['md', '(min-width: 640px)'],
    ];
    const media = queries.map(([tier, query]) => ({
      tier,
      list: window.matchMedia(query),
    }));
    const syncTier = () => {
      const match = media.find((item) => item.list.matches);
      this.tier.set(match?.tier ?? 'sm');
    };
    syncTier();
    for (const item of media) {
      item.list.addEventListener('change', syncTier);
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.motion.set(!reduce);
    const timer = reduce
      ? 0
      : window.setInterval(() => {
          if (!this.held() && !this.stopped()) {
            this.step(1);
          }
        }, 4600);

    this.destroyRef.onDestroy(() => {
      for (const item of media) {
        item.list.removeEventListener('change', syncTier);
      }
      if (timer) {
        window.clearInterval(timer);
      }
    });
  }

  protected choose(index: number): void {
    if (index === this.active()) {
      this.step(1);
      return;
    }
    this.go(index);
  }

  protected step(direction: 1 | -1): void {
    const count = this.templates.length;
    this.go((this.active() + direction + count) % count);
  }

  private go(index: number): void {
    this.from.set(this.active());
    this.active.set(index);
  }

  protected pose(index: number) {
    const delta = this.delta(index, this.active());
    const previous = this.delta(index, this.from());
    const distance = Math.abs(delta);
    const frame = this.frame();
    const lift = this.hover() === index ? -18 : 0;
    const x = delta * frame.spread;
    const y = distance * 22 + lift;
    const rotate = delta * frame.rotate;
    const scale = 1 - distance * 0.07;

    return {
      instant: Math.abs(delta - previous) > 2,
      active: delta === 0,
      z: 20 - distance,
      transform: `translateX(calc(-50% + ${x}px)) translateY(${y}px) rotate(${rotate}deg) scale(${scale})`,
    };
  }

  private delta(index: number, active: number): number {
    const count = this.templates.length;
    let value = index - active;
    value = ((value % count) + count) % count;
    if (value > 2) {
      value -= count;
    }
    return value;
  }
}
