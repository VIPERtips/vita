import { Component, computed, input } from '@angular/core';

export type CvPaperVariant = 0 | 1 | 2;

@Component({
  selector: 'app-cv-paper',
  template: `
    <article
      class="relative h-full w-full overflow-hidden bg-paper text-navy shadow-[0_8px_28px_rgba(11,23,56,0.08)]"
      [class]="frameClass()"
      aria-hidden="true"
    >
      <div [class]="headerClass()">
        @if (showAvatar()) {
          <div class="mb-3 flex justify-center">
            <span
              class="size-14 rounded-full border-2 border-white bg-[url('/avatars/placeholder.svg')] bg-cover bg-center shadow-sm"
              role="presentation"
            ></span>
          </div>
        }
        <p class="text-[0.65rem] font-bold tracking-[0.14em] uppercase sm:text-[0.7rem]">
          {{ name() }}
        </p>
        <p class="mt-1 text-[0.45rem] tracking-[0.16em] text-green-ink uppercase sm:text-[0.5rem]">
          {{ role() }}
        </p>
        <p class="mt-1.5 text-[0.4rem] text-muted sm:text-[0.45rem]">
          Harare · sample&#64;email.com
        </p>
      </div>

      @for (section of sections; track section) {
        <div class="mt-[7%]">
          <p
            class="mb-[4%] text-[0.45rem] font-bold tracking-[0.14em] text-green-ink uppercase sm:text-[0.5rem]"
          >
            {{ section }}
          </p>
          <div class="space-y-1.5">
            @for (line of linesFor(section); track $index) {
              <div class="h-0.5 rounded-full bg-line" [style.width.%]="line"></div>
            }
          </div>
        </div>
      }
    </article>
  `,
})
export class CvPaper {
  readonly variant = input<CvPaperVariant>(0);
  readonly name = input('Tanaka Moyo');
  readonly role = input('Product Designer');
  readonly showAvatar = input(true);

  protected readonly sections = ['Profile', 'Experience', 'Education', 'Skills'] as const;

  protected readonly frameClass = computed(() => {
    if (this.variant() === 1) {
      return 'border-t-[5px] border-navy p-[11%]';
    }
    if (this.variant() === 2) {
      return 'border-l-4 border-green p-[11%]';
    }
    return 'p-[11%]';
  });

  protected readonly headerClass = computed(() => {
    const centered = this.variant() === 1 ? 'text-center' : '';
    const rule = this.variant() === 2 ? '' : 'border-b border-line-strong pb-[7%]';
    return `${centered} ${rule}`.trim();
  });

  protected linesFor(section: string): number[] {
    if (section === 'Experience') {
      return [100, 88, 72, 94, 66];
    }
    if (section === 'Skills') {
      return [80, 62];
    }
    return [100, 86, 70];
  }
}
