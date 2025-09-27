import { createFeatureSelector, createSelector } from '@ngrx/store';

import { CoursesState } from './courses.state';

const getCoursesState = createFeatureSelector<CoursesState>('courses');

export const getCourses = createSelector(getCoursesState, (state) => {
  return state.courses;
});

export const getShowForm = createSelector(getCoursesState, (state) => {
  return state.showForm;
});
export const getEditMode = createSelector(getCoursesState, (state) => {
  return state.isEditMode;
});
export const getSelctedCourse = createSelector(getCoursesState, (state) => {
  return state.selectedCourse;
});
