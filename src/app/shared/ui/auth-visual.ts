import { Component, input } from '@angular/core';
import { LucideCheck, LucideLock } from '@lucide/angular';
import { Logo } from './logo';

@Component({
  selector: 'app-auth-visual',
  imports: [Logo, LucideCheck, LucideLock],
  template: `
    <div
      class="relative isolate flex h-full min-h-[28rem] flex-col justify-between overflow-hidden p-8 text-paper sm:p-12 lg:min-h-full lg:p-14"
    >
      <div
        aria-hidden="true"
        class="auth-glow pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,#36c66b55,transparent_70%)]"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,#1d9e5033,transparent_70%)]"
      ></div>
      <div aria-hidden="true" class="surface-grid absolute inset-0 opacity-[0.12]"></div>

      <div class="relative z-10">
        <app-logo tone="light" />
        <p class="type-kicker mt-14 text-green-bright">{{ eyebrow() }}</p>
        <h2 class="type-title mt-5 max-w-md text-balance text-paper">{{ headline() }}</h2>
        <p class="mt-5 max-w-sm text-base leading-8 text-[#c8d4c4]">{{ support() }}</p>
      </div>

      <div class="relative z-10 mt-12 h-[260px] w-full max-w-md" aria-hidden="true">
        <svg viewBox="0 0 420 240" class="absolute inset-0 h-full w-full overflow-visible">
          <path
            class="auth-path"
            d="M20 170 C 80 50, 170 210, 240 85 S 350 35, 400 110"
            fill="none"
            stroke="#6fc98c"
            stroke-width="1.5"
          />
          <circle cx="240" cy="85" r="5" fill="#36c66b" />
          <circle cx="240" cy="85" r="14" fill="#36c66b" fill-opacity="0.15" />
        </svg>

        <div
          class="auth-sheet absolute top-2 left-4 h-[200px] w-[158px] -rotate-[6deg] rounded-xl border border-white/15 bg-[#15233f] p-4"
        >
          <div class="h-2 w-14 rounded-full bg-green"></div>
          <div class="mt-5 h-2.5 w-28 rounded-full bg-white/85"></div>
          <div class="mt-2 h-1.5 w-20 rounded-full bg-white/25"></div>
          <div class="mt-7 space-y-2">
            <div class="h-1.5 w-full rounded-full bg-white/15"></div>
            <div class="h-1.5 w-[85%] rounded-full bg-white/15"></div>
            <div class="h-1.5 w-[70%] rounded-full bg-white/15"></div>
            <div class="h-1.5 w-[78%] rounded-full bg-white/15"></div>
          </div>
        </div>

        <div
          class="absolute top-8 right-2 h-[200px] w-[158px] rotate-[7deg] rounded-xl border border-white/25 bg-paper p-4 text-navy"
        >
          <div class="h-2 w-14 rounded-full bg-green"></div>
          <div class="mt-5 h-2.5 w-28 rounded-full bg-navy"></div>
          <div class="mt-2 h-1.5 w-20 rounded-full bg-line"></div>
          <div class="mt-7 space-y-2">
            <div class="h-1.5 w-full rounded-full bg-surface"></div>
            <div class="h-1.5 w-[85%] rounded-full bg-surface"></div>
            <div class="h-1.5 w-[70%] rounded-full bg-surface"></div>
            <div class="h-1.5 w-[78%] rounded-full bg-surface"></div>
          </div>
          <p class="mt-6 text-[10px] font-semibold tracking-wide text-green-ink uppercase">
            Ready to apply
          </p>
        </div>

        <div
          class="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-green px-3.5 py-2 text-xs font-semibold text-white"
        >
          <svg lucideCheck aria-hidden="true" [size]="14"></svg>
          Truthful. Thoughtful. Uniquely you.
        </div>
      </div>

      <p class="relative z-10 mt-10 inline-flex items-center gap-2 text-sm text-[#9aab98]">
        <svg lucideLock aria-hidden="true" [size]="14"></svg>
        Your story belongs to you. Always.
      </p>
    </div>
  `,
  host: {
    class: 'block h-full bg-navy-deep',
  },
})
export class AuthVisual {
  readonly eyebrow = input('Your next chapter starts here');
  readonly headline = input('A career worth putting on paper.');
  readonly support = input(
    'One profile. Every opportunity. Build documents that tell your story, with confidence.',
  );
}
