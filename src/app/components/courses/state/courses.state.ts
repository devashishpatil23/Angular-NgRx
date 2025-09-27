import { ICourse } from '../../../models/courses.model';

export interface CoursesState {
  courses: ICourse[];
  showForm: boolean;
  isEditMode: boolean;
  selectedCourse: ICourse | null;
}

export const initialState: CoursesState = {
  courses: [
    {
      id: 1,
      title: 'Angular for Beginners',
      description: 'Learn Angular from scratch with hands-on examples.',
      image: 'https://via.placeholder.com/300x180',
      author: 'John Doe',
      price: '$49.99',
    },
    {
      id: 2,
      title: 'Mastering TypeScript',
      description: 'Deep dive into TypeScript for scalable applications.',
      image: 'https://via.placeholder.com/300x180',
      author: 'Jane Smith',
      price: '$59.99',
    },
    {
      id: 3,
      title: 'Bootstrap Made Easy',
      description: 'Quickly learn Bootstrap 5 with projects.',
      image: 'https://via.placeholder.com/300x180',
      author: 'Michael Brown',
      price: '$29.99',
    },
  ],
  showForm: false,
  isEditMode: false,
  selectedCourse: null,
};
