import { Component } from '@angular/core';

@Component({
  selector: 'app-container',
  template: '<ng-content />',
  host: {
    class: 'mx-auto block w-full max-w-[80rem] px-5 sm:px-10',
  },
})
export class Container {}
