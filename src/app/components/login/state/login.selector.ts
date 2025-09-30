import { createFeatureSelector, createSelector } from '@ngrx/store';
import { LoginModeState } from './login.state';

const getLoginState = createFeatureSelector<LoginModeState>('login');

export const loginMode = createSelector(getLoginState, (state) => {
  return state.loginMode;
});
