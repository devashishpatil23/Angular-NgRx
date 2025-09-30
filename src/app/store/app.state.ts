import { counterReducer } from '../components/counter/states/counter.reducers';
import { CounterState } from '../components/counter/states/counter.state';
import { coursesReducer } from '../components/courses/state/courses.reducer';
import { CoursesState } from '../components/courses/state/courses.state';
import { loginReducer } from '../components/login/state/login.reducer';
import { LoginModeState } from '../components/login/state/login.state';
export interface AppState {
  counter: CounterState;
  courses: CoursesState;
  getLoginState: LoginModeState;
}
export const appReducer = {
  counter: counterReducer,
  courses: coursesReducer,
  login: loginReducer,
};
