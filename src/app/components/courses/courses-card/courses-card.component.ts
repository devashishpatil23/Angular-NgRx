import { Component, Input } from '@angular/core';
import { ICourse } from '../../../models/courses.model';

@Component({
  selector: 'app-courses-card',
  imports: [],
  templateUrl: './courses-card.component.html',
  styleUrl: './courses-card.component.scss',
})
export class CoursesCardComponent {
  @Input() course: ICourse | null = null;
}
