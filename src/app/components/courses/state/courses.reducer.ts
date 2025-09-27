import { createReducer, on } from '@ngrx/store';

import { initialState } from './courses.state';
import {
  createCourse,
  deleteCourse,
  setEditMode,
  setSeletedCourse,
  showFrom,
  updateCourse,
} from './courses.actions';

export const coursesReducer = createReducer(
  initialState,
  on(showFrom, (state, action) => {
    return { ...state, showForm: action.value };
  }),
  on(setEditMode, (state, action) => {
    return { ...state, isEditMode: action.value };
  }),
  on(createCourse, (state, action) => {
    const courese = { ...action.course, id: state.courses.length };
    return { ...state, courses: [...state.courses, courese] };
  }),
  on(setSeletedCourse, (state, action) => {
    return { ...state, selectedCourse: action.course };
  }),
  on(updateCourse, (state, action) => {
    const updateCourses = state.courses.map((course) => {
      return course.id == action.course?.id ? action.course : course;
    });
    return { ...state, courses: updateCourses };
  }),
  on(deleteCourse, (state, action) => {
    const updateCourse = state.courses.filter((course) => {
      return course.id !== action.id;
    });
    return { ...state, courses: updateCourse };
  })
);
