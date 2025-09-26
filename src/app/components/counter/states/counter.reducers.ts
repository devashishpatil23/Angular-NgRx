import { createReducer, on } from '@ngrx/store';
import { initialState } from './counter.state';
import {
  decrement,
  increment,
  incrementBy,
  reset,
  toggle,
} from './counter.action';

export const counterReducer = createReducer(
  initialState,
  on(increment, (state) => {
    return { ...state, counter: state.counter + 1 };
  }),
  on(decrement, (state) => {
    return { ...state, counter: state.counter - 1 };
  }),
  on(reset, (state) => {
    return { ...state, counter: 0 };
  }),
  on(incrementBy, (state, action) => {
    return { ...state, counter: state.counter + action.value };
  }),
  on(toggle, (state) => {
    return { ...state, toggle: !state.toggle };
  })
);
