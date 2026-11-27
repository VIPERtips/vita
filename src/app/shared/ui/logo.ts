import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideLayers } from '@lucide/angular';

@Component({
  selector: 'app-logo',
  imports: [RouterLink, LucideLayers],
  template: `
    <a
      routerLink="/"
      class="inline-flex min-h-11 items-center gap-2.5 text-[1.35rem] font-bold tracking-[-0.04em] no-underline"
      [class]="tone() === 'light' ? 'text-paper' : 'text-navy'"
      [attr.aria-label]="label()"
    >
      <span
        class="flex size-9 items-center justify-center rounded-control bg-green text-white"
        aria-hidden="true"
      >
        <svg lucideLayers [size]="22"></svg>
      </span>
      <span>cv<span class="font-medium">studio</span></span>
      <span class="mb-3 size-1.5 rounded-full bg-green-bright" aria-hidden="true"></span>
    </a>
  `,
})
export class Logo {
  readonly label = input('CV Studio home');
  readonly tone = input<'default' | 'light'>('default');
}
