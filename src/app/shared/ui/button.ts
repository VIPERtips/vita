import { computed, Directive, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Directive({
  selector: 'a[appButton], button[appButton]',
  host: {
    '[class]': 'classes()',
  },
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');

  protected readonly classes = computed(() => {
    const size = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-11 px-5 text-sm',
      lg: 'h-12 px-6 text-sm sm:text-base',
    }[this.size()];

    const variant = {
      primary: 'bg-green text-white hover:bg-green-dark',
      secondary: 'border border-line bg-paper text-navy hover:bg-green-soft',
      ghost: 'bg-transparent text-navy hover:bg-green-soft',
    }[this.variant()];

    return [
      'inline-flex items-center justify-center gap-2 rounded-control font-semibold no-underline',
      'transition-colors disabled:pointer-events-none disabled:opacity-50',
      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-green-dark',
      size,
      variant,
    ].join(' ');
  });
}
