import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { CvPaper, type CvPaperVariant } from '../../shared/ui/cv-paper';

interface HeroSheet {
  name: string;
  variant: CvPaperVariant;
}

@Component({
  selector: 'app-hero-sheets',
  imports: [CvPaper],
  template: `
    <div
      class="mx-auto w-full max-w-3xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Sample CV layouts"
      (pointerenter)="held.set(true)"
      (pointerleave)="held.set(false)"
    >
    <div class="relative h-[380px] sm:h-[460px]">
      @for (sheet of sheets; track sheet.name; let i = $index) {
        <button
          type="button"
          class="absolute top-4 left-1/2 h-[340px] w-[220px] origin-center overflow-hidden rounded-[1.15rem] border border-white bg-white shadow-[0_24px_50px_-28px_rgba(11,23,56,0.55)] transition-transform duration-700 ease-out sm:top-2 sm:h-[432px] sm:w-[300px]"
          [style.transform]="pose(i)"
          [style.z-index]="layer(i)"
          [attr.aria-current]="isFront(i) ? 'true' : null"
          [attr.aria-label]="
            isFront(i) ? sheet.name + ' is in front. Show the next layout' : 'Bring ' + sheet.name + ' to the front'
          "
          (mouseenter)="hover.set(i)"
          (mouseleave)="hover.set(-1)"
          (focus)="hover.set(i)"
          (blur)="hover.set(-1)"
          (click)="choose(i)"
        >
          <span class="block h-[720px] w-[500px] origin-top-left scale-[0.44] sm:scale-[0.6]">
            <app-cv-paper [variant]="sheet.variant" />
          </span>
        </button>
      }
    </div>

    <div class="mt-4 flex items-center justify-center gap-2" role="group" aria-label="Choose a layout">
      @for (sheet of sheets; track sheet.name; let i = $index) {
        <button
          type="button"
          class="h-2.5 rounded-full transition-all duration-300"
          [class]="isFront(i) ? 'w-8 bg-green' : 'w-2.5 bg-[#c5d0c2] hover:bg-green/60'"
          [attr.aria-current]="isFront(i) ? 'true' : null"
          [attr.aria-label]="'Show ' + sheet.name"
          (click)="active.set(i)"
        ></button>
      }
    </div>
    </div>
  `,
})
export class HeroSheets {
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly sheets: readonly HeroSheet[] = [
    { name: 'The Professional', variant: 0 },
    { name: 'The Modern', variant: 1 },
    { name: 'The Editorial', variant: 4 },
  ];

  protected readonly active = signal(0);
  protected readonly hover = signal(-1);
  protected readonly held = signal(false);
  private readonly spread = signal(172);

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const tabletQuery = window.matchMedia('(min-width: 640px)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const syncSpread = () => {
      if (desktopQuery.matches) {
        this.spread.set(172);
        return;
      }
      this.spread.set(tabletQuery.matches ? 118 : 78);
    };
    syncSpread();
    tabletQuery.addEventListener('change', syncSpread);
    desktopQuery.addEventListener('change', syncSpread);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = reduce
      ? 0
      : window.setInterval(() => {
          if (!this.held() && this.hover() < 0) {
            this.advance();
          }
        }, 4200);

    this.destroyRef.onDestroy(() => {
      tabletQuery.removeEventListener('change', syncSpread);
      desktopQuery.removeEventListener('change', syncSpread);
      if (timer) {
        window.clearInterval(timer);
      }
    });
  }

  protected choose(index: number): void {
    if (this.isFront(index)) {
      this.advance();
      return;
    }
    this.active.set(index);
  }

  protected isFront(index: number): boolean {
    return this.delta(index) === 0;
  }

  protected layer(index: number): number {
    if (this.hover() === index) {
      return 30;
    }
    return 12 - Math.abs(this.delta(index));
  }

  protected pose(index: number): string {
    const delta = this.delta(index);
    const x = delta * this.spread();
    const y = Math.abs(delta) * 18;
    const tilt = delta * 7 + (this.hover() === index ? 5 : 0);
    const scale = delta === 0 ? 1 : 0.92;
    return `translateX(calc(-50% + ${x}px)) translateY(${y}px) rotate(${tilt}deg) scale(${scale})`;
  }

  private advance(): void {
    const count = this.sheets.length;
    this.active.update((value) => (value - 1 + count) % count);
  }

  private delta(index: number): number {
    const count = this.sheets.length;
    let value = index - this.active();
    value = ((value % count) + count) % count;
    if (value > count / 2) {
      value -= count;
    }
    return value;
  }
}
