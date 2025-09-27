import { Component, inject, Input } from '@angular/core';
import { ICourse } from '../../../models/courses.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import {
  deleteCourse,
  setEditMode,
  setSeletedCourse,
  showFrom,
} from '../state/courses.actions';

@Component({
  selector: 'app-courses-card',
  imports: [],
  templateUrl: './courses-card.component.html',
  styleUrl: './courses-card.component.scss',
})
export class CoursesCardComponent {
  store = inject(Store<AppState>);
  @Input() course: ICourse | null = null;

  onCourseEdit() {
    this.store.dispatch(showFrom({ value: true }));
    this.store.dispatch(setEditMode({ value: true }));
    this.store.dispatch(setSeletedCourse({ course: this.course }));
  }

  onDeleteCourse() {
    const confirmDelete = confirm('Are sure to Delete the course');
    if (confirmDelete) {
      this.store.dispatch(deleteCourse({ id: this.course?.id }));
    }
  }
}
