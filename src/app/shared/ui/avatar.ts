import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  template: `
    @if (imageUrl()) {
      <img [src]="imageUrl()" [alt]="alt()" [class]="frame()" />
    } @else {
      <span [class]="fallback()" aria-hidden="true">{{ initials() }}</span>
    }
  `,
})
export class Avatar {
  readonly imageUrl = input('');
  readonly name = input('');
  readonly alt = input('Profile photo');
  readonly size = input<'sm' | 'lg'>('sm');
  readonly tone = input<'soft' | 'solid'>('soft');

  protected readonly initials = computed(() => {
    const parts = this.name().trim().split(/\s+/).filter(Boolean);
    const letters = parts
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
    return letters || 'V';
  });

  protected readonly frame = computed(() => {
    const size = this.size() === 'lg' ? 'size-16' : 'size-10';
    return `${size} rounded-full object-cover`;
  });

  protected readonly fallback = computed(() => {
    const size = this.size() === 'lg' ? 'size-16 text-lg' : 'size-10 text-sm';
    const tone =
      this.tone() === 'solid' ? 'bg-green font-semibold text-white' : 'bg-green-soft font-semibold text-green-ink';
    return `${size} inline-flex items-center justify-center rounded-full ${tone}`;
  });
}
