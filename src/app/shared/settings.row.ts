import { Component, input } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'app-settings-row',
  template: `
    <section
      class="grid gap-3 border-t border-line py-6 first:border-t-0 sm:grid-cols-[11rem_1fr] sm:gap-8"
      [attr.aria-labelledby]="id"
    >
      <h2 [id]="id" class="text-sm font-medium text-navy sm:pt-3">{{ label() }}</h2>
      <div class="min-w-0"><ng-content /></div>
    </section>
  `,
})
export class SettingsRow {
  readonly label = input.required<string>();
  protected readonly id = `settings-row-${nextId++}`;
}