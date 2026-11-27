import { Component, computed, input } from '@angular/core';
import { Container } from './container';

export type SectionTone = 'surface' | 'paper' | 'mist' | 'navy';

@Component({
  selector: 'section[appSection]',
  imports: [Container],
  template: `
    <app-container>
      <ng-content />
    </app-container>
  `,
  host: {
    '[class]': 'classes()',
  },
})
export class Section {
  readonly tone = input<SectionTone>('surface');

  protected readonly classes = computed(() => {
    const tone = {
      surface: 'bg-surface text-ink',
      paper: 'bg-paper text-ink',
      mist: 'bg-green-soft text-ink',
      navy: 'bg-navy text-paper',
    }[this.tone()];

    return `py-16 sm:py-24 ${tone}`;
  });
}
