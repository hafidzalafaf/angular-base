import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})
export class CounterComponent {
  count = 0;
  step = 1;

  increment() {
    this.count += this.step;
  }

  decrement() {
    this.count -= this.step;
  }

  reset() {
    this.count = 0;
  }

  onStepChange(newStep: string) {
    const parsedStep = parseInt(newStep, 10);
    this.step = isNaN(parsedStep) ? 1 : parsedStep;
  }
}
