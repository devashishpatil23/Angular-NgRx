import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { CounterState } from '../states/counter.state';
import { getCounter } from '../states/counter.selector';
import { Observable } from 'rxjs';
import { AppState } from '../../../store/app.state';

@Component({
  selector: 'app-counter-value',
  imports: [AsyncPipe],
  templateUrl: './counter-value.component.html',
  styleUrl: './counter-value.component.scss',
})
export class CounterValueComponent implements OnInit {
  store = inject(Store<AppState>);

  counter$: Observable<number> | null = null;

  ngOnInit(): void {
    this.counter$ = this.store.select(getCounter);
  }
}
