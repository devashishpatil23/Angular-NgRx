import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { ValidationMessages } from '../../validation/validation-messages';

@Component({
  selector: 'app-error-message',

  templateUrl: './error-message.component.html',
  styleUrl: './error-message.component.scss',
})
export class ErrorMessageComponent {
  @Input() control!: AbstractControl | null;
  @Input() fieldName!: string;

  get errorMessage(): string | null {
    if (this.control && this.control.touched && this.control.errors) {
      for (const error in this.control.errors) {
        if (ValidationMessages[this.fieldName]?.[error]) {
          return ValidationMessages[this.fieldName][error];
        }
      }
    }

    return null;
  }
}
