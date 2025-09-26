import { Component, inject, OnInit } from '@angular/core';
import { CoursesCardComponent } from './courses-card/courses-card.component';
import { ICourse } from '../../models/courses.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { Observable } from 'rxjs';
import { getCourses, showForm } from './state/courses.selector';
import { AsyncPipe } from '@angular/common';
import { AddCourseComponent } from './add-course/add-course.component';
import { showFrom } from './state/courses.actions';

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
    this.showForm$ = this.store.select(showForm);
  }

  showCreateForm() {
    this.store.dispatch(showFrom({ value: true }));
  }
}
