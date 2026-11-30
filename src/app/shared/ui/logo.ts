import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `
    <a
      [routerLink]="href()"
      class="inline-flex min-h-11 items-center gap-2 pr-1 no-underline"
      [class]="tone() === 'light' ? 'text-paper' : 'text-navy'"
      [attr.aria-label]="label()"
    >
      <svg viewBox="0 0 32 32" class="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="10" fill="#1d9e50" />
        <path
          d="M9 8.5h4.2l2.8 9.2 2.8-9.2H23L17.2 23h-2.4L9 8.5Z"
          fill="#ffffff"
        />
      </svg>
      <span class="font-display text-[1.45rem] leading-none font-medium tracking-[-0.03em]">
        Vita
      </span>
    </a>
  `,
})
export class Logo {
  readonly label = input('Vita, home');
  readonly href = input('/');
  readonly tone = input<'default' | 'light'>('default');
}
