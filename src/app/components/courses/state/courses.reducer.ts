import { createReducer, on } from '@ngrx/store';

import { initialState } from './courses.state';
import { showFrom } from './courses.actions';

export const coursesReducer = createReducer(
  initialState,
  on(showFrom, (state, action) => {
    return { ...state, showForm: action.value };
  })
);
