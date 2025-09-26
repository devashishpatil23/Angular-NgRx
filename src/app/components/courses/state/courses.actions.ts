import { createAction, props } from '@ngrx/store';

export const showFrom = createAction('showForm', props<{ value: boolean }>());
