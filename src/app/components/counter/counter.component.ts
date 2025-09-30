import { Component, importProvidersFrom } from '@angular/core';
import { CounterButtonComponent } from './counter-button/counter-button.component';
import { CounterValueComponent } from './counter-value/counter-value.component';
import { CustomInputComponent } from './custom-input/custom-input.component';
import { provideState } from '@ngrx/store';
import { counterReducer } from './states/counter.reducers';

@Component({
  selector: 'app-counter',
  imports: [
    CounterButtonComponent,
    CounterValueComponent,
    CustomInputComponent,
  ],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss',
})
export class CounterComponent {}
