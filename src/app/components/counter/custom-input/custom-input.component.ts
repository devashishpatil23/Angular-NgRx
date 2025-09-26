import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { CounterState } from '../states/counter.state';
import { incrementBy, toggle } from '../states/counter.action';
import { counterReducer } from '../states/counter.reducers';
import { getToggle } from '../states/counter.selector';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { AppState } from '../../../store/app.state';

@Component({
  selector: 'app-custom-input',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './custom-input.component.html',
  styleUrl: './custom-input.component.scss',
})
export class CustomInputComponent implements OnInit {
  customValue: number = 10;
  store = inject(Store<AppState>);
  showEle$: Observable<boolean> | null = null;

  ngOnInit(): void {
    this.showEle$ = this.store.select(getToggle);
  }
  onIncrementByValue() {
    this.store.dispatch(incrementBy({ value: +this.customValue }));
  }
  onShowEle() {
    this.store.dispatch(toggle());
  }
}
