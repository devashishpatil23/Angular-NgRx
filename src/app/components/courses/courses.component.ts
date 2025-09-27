import { Component, inject, OnInit } from '@angular/core';
import { CoursesCardComponent } from './courses-card/courses-card.component';
import { ICourse } from '../../models/courses.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { Observable } from 'rxjs';
import { getCourses, getShowForm } from './state/courses.selector';
import { AsyncPipe } from '@angular/common';
import { AddCourseComponent } from './add-course/add-course.component';
import { setEditMode, showFrom } from './state/courses.actions';

@Component({
  selector: 'app-courses',
  imports: [CoursesCardComponent, AsyncPipe, AddCourseComponent],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.scss',
})
export class CoursesComponent implements OnInit {
  courses$: Observable<ICourse[]> | null = null;
  showForm$: Observable<boolean> | null = null;
  store = inject(Store<AppState>);
  ngOnInit() {
    this.courses$ = this.store.select(getCourses);
    this.showForm$ = this.store.select(getShowForm);
  }

  showCreateForm() {
    this.store.dispatch(setEditMode({ value: false }));
    this.store.dispatch(showFrom({ value: true }));
  }
}
