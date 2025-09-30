import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { loginMode } from './state/login.selector';
import { Observable } from 'rxjs';
import { setLoginMode } from './state/login.actions';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, AsyncPipe, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  fb = inject(FormBuilder);
  store = inject(Store<AppState>);
  loginMode$: Observable<boolean> | null = null;

  ngOnInit(): void {
    this.initForm();
    this.loginMode$ = this.store.select(loginMode);
  }
  toggleAuthMode() {
    this.store.dispatch(setLoginMode());
  }

  initForm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get email() {
    return this.loginForm.get('email')!;
  }

  get password() {
    return this.loginForm.get('password')!;
  }
}
