import { computed, Component, Directive, input } from '@angular/core';

@Directive({
  selector: 'input[appControl], textarea[appControl], select[appControl]',
  host: {
    class:
      'w-full rounded-control border border-line bg-paper px-3 py-2 text-base text-ink placeholder:text-muted focus-visible:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy',
  },
})
export class Control {}

@Component({
  selector: 'app-field',
  template: `
    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-ink" [attr.for]="controlId()">{{ label() }}</label>
      <ng-content />
      @if (hint()) {
        <p [id]="hintId()" class="text-sm font-normal text-muted">{{ hint() }}</p>
      }
    </div>
  `,
})
export class Field {
  readonly label = input.required<string>();
  readonly controlId = input.required<string>();
  readonly hint = input<string>();

  protected readonly hintId = computed(() => `${this.controlId()}-hint`);
}
