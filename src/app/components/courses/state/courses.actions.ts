import { createAction, props } from '@ngrx/store';
import { ICourse } from '../../../models/courses.model';

export const showFrom = createAction('showForm', props<{ value: boolean }>());
export const setEditMode = createAction(
  'setEditMode',
  props<{ value: boolean }>()
);

export const createCourse = createAction(
  '[course] create course',
  props<{ course: ICourse }>()
);

export const setSeletedCourse = createAction(
  '[course] set seleted Course',
  props<{ course: ICourse | null }>()
);
export const updateCourse = createAction(
  '[courses]  update course',
  props<{ course: ICourse }>() 
);

export const deleteCourse = createAction(
  '[courses] delete course',
  props<{ id?: number }>()
);
