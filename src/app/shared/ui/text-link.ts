import { Directive } from '@angular/core';

@Directive({
  selector: 'a[appTextLink]',
  host: {
    class:
      'font-semibold text-green-ink underline decoration-green-ink/40 underline-offset-4 hover:decoration-green-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-navy',
  },
})
export class TextLink {}
