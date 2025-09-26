import { counterReducer } from '../components/counter/states/counter.reducers';
import { CounterState } from '../components/counter/states/counter.state';
import { coursesReducer } from '../components/courses/state/courses.reducer';
import { CoursesState } from '../components/courses/state/courses.state';
export interface AppState {
  counter: CounterState;
  courses: CoursesState;
}
export const appReducer = {
  counter: counterReducer,
  courses: coursesReducer,
};
