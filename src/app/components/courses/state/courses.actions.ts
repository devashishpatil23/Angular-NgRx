import { createAction, props } from '@ngrx/store';
import { ICourse } from '../../../models/courses.model';

export const showFrom = createAction('showForm', props<{ value: boolean }>());
export const setEditMode = createAction(
  'setEditMode',
  props<{ value: boolean }>()
);

export const createCourse = createAction(
  'createCourse',
  props<{ course: ICourse }>()
);

export const setSeletedCourse = createAction(
  'setSeletedCourse',
  props<{ course: ICourse | null }>()
);
export const updateCourse = createAction(
  'updateCourse',
  props<{ course: ICourse }>() 
);

export const deleteCourse = createAction(
  'deleteCourse',
  props<{ id?: number }>()
);
