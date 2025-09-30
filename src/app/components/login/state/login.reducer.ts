import { createReducer, on } from '@ngrx/store';

import { setLoginMode } from './login.actions';
import { state } from '@angular/animations';
import { initialLoginModeState } from './login.state';

export const loginReducer = createReducer(
  initialLoginModeState,
  on(setLoginMode, (state) => {
    return { ...state, loginMode: !state.loginMode };
  })
);
