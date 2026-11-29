import { Component } from '@angular/core';
import { CvPaper } from '../../shared/ui/cv-paper';

@Component({
  selector: 'app-hero-sheets',
  imports: [CvPaper],
  template: `
    <div class="relative mx-auto h-[460px] w-full max-w-xl overflow-hidden sm:h-[540px] sm:overflow-visible" aria-hidden="true">
      <div
        class="absolute top-10 left-0 h-[390px] w-[220px] -rotate-6 overflow-hidden rounded-[1.1rem] border border-white bg-white shadow-[0_24px_50px_-30px_rgba(11,23,56,0.55)] sm:h-[460px] sm:w-[290px]"
      >
        <div class="h-[720px] w-[500px] origin-top-left scale-[0.5] sm:scale-[0.58]">
          <app-cv-paper [variant]="1" />
        </div>
      </div>
      <div
        class="absolute top-8 right-0 h-[390px] w-[220px] rotate-6 overflow-hidden rounded-[1.1rem] border border-white bg-white shadow-[0_24px_50px_-30px_rgba(11,23,56,0.55)] sm:h-[460px] sm:w-[290px]"
      >
        <div class="h-[720px] w-[500px] origin-top-left scale-[0.5] sm:scale-[0.58]">
          <app-cv-paper [variant]="4" />
        </div>
      </div>
      <div class="absolute top-0 left-1/2 -translate-x-1/2">
      <div
        class="hero-paper h-[420px] w-[270px] overflow-hidden rounded-[1.15rem] border border-white bg-white shadow-[0_30px_60px_-28px_rgba(11,23,56,0.6)] sm:h-[500px] sm:w-[320px]"
      >
        <div class="h-[720px] w-[500px] origin-top-left scale-[0.54] sm:scale-[0.64]">
          <app-cv-paper [variant]="0" />
        </div>
      </div>
      </div>
    </div>
  `,
})
export class HeroSheets {}
