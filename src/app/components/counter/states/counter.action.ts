import { createAction, props } from '@ngrx/store';

export const increment = createAction('increment');
export const decrement = createAction('decrement');
export const reset = createAction('reset');
export const incrementBy = createAction(
  'incrementBy',
  props<{ value: number }>()
);
export const toggle = createAction('toggle');
