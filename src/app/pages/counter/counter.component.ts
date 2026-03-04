import { Component, Signal, signal } from "@angular/core";

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})
export class CounterPageComponent {
  signalCount = signal(0);
  count: number = 0;

  onAdd() {
    this.count++;
    this.signalCount.update(count => count + 1);
  }

  onSubstract() {
    this.count--;
    this.signalCount.update(count => count - 1);
  }
}
