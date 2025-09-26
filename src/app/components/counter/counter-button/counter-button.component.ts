import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset } from '../states/counter.action';
import { CounterState } from '../states/counter.state';

@Component({
  selector: 'app-counter-button',
  imports: [],
  templateUrl: './counter-button.component.html',
  styleUrl: './counter-button.component.scss',
})
export class CounterButtonComponent {
  store = inject(Store<{ counter: CounterState }>);
  onRest() {
    this.store.dispatch(reset());
  }
  onIncrement() {
    this.store.dispatch(increment());
  }
  onDcrement() {
    this.store.dispatch(decrement());
  }
}
