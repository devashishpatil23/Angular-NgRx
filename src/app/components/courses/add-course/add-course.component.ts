import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import { showFrom } from '../state/courses.actions';

@Component({
  selector: 'app-add-course',
  imports: [],
  templateUrl: './add-course.component.html',
  styleUrl: './add-course.component.scss',
})
export class AddCourseComponent {
  store = inject(Store<AppState>);

  hideForm() {
    this.store.dispatch(showFrom({ value: false }));
  }
}
