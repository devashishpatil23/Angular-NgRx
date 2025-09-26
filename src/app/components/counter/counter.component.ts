import { Component } from '@angular/core';
import { CounterButtonComponent } from "./counter-button/counter-button.component";
import { CounterValueComponent } from "./counter-value/counter-value.component";
import { CustomInputComponent } from "./custom-input/custom-input.component";

@Component({
  selector: 'app-counter',
  imports: [CounterButtonComponent, CounterValueComponent, CustomInputComponent],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss'
})
export class CounterComponent {

}
