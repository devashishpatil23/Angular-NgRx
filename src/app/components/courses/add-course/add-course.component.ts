import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';
import {
  createCourse,
  setEditMode,
  setSeletedCourse,
  showFrom,
  updateCourse,
} from '../state/courses.actions';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ErrorMessageComponent } from '../../../shared/components/error-message/error-message.component';
import { getEditMode, getSelctedCourse } from '../state/courses.selector';
import { ICourse } from '../../../models/courses.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-add-course',
  imports: [ReactiveFormsModule, ErrorMessageComponent],
  templateUrl: './add-course.component.html',
  styleUrl: './add-course.component.scss',
})
export class AddCourseComponent implements OnInit {
  store = inject(Store<AppState>);
  courseForm!: FormGroup;
  fb = inject(FormBuilder);
  editMode: boolean = false;
  selectedCourse: ICourse | null = null;
  destroyRef = inject(DestroyRef);
  ngOnInit(): void {
    this.store
      .select(getEditMode)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.editMode = value;
      });
    this.initializeForm();
    this.getCourseToEdit();
  }

  getCourseToEdit() {
    this.store
      .select(getSelctedCourse)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((course) => {
        this.selectedCourse = course;
      });
    if (this.editMode && this.selectedCourse) {
      this.courseForm.patchValue(this.selectedCourse);
    }
  }

  onSubmitForm() {
    if (this.editMode) {
      const updatedCourse = {
        ...this.courseForm.value,
        id: this.selectedCourse?.id,
      };
      this.store.dispatch(updateCourse({ course: updatedCourse }));
      this.store.dispatch(setEditMode({ value: false }));
      this.store.dispatch(setSeletedCourse({ course: null }));
    } else {
      this.store.dispatch(createCourse({ course: this.courseForm.value }));
    }
    this.hideForm();
  }

  hideForm() {
    this.store.dispatch(showFrom({ value: false }));

    this.courseForm.reset();
  }

  initializeForm() {
    this.courseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      image: [null, Validators.required],
      author: ['', Validators.required],
      price: [null, Validators.required],
    });
  }
}
