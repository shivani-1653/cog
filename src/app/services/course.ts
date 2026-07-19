import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private courses: Course[] = [
    {
      id: 1,
      name: 'Angular',
      code: 'ANG101',
      credits: 3,
      gradeStatus: 'passed',
    },
    {
      id: 2,
      name: 'Java',
      code: 'JAVA201',
      credits: 4,
      gradeStatus: 'failed',
    },
    {
      id: 3,
      name: 'Python',
      code: 'PY301',
      credits: 2,
      gradeStatus: 'pending',
    },
    {
      id: 4,
      name: 'React',
      code: 'RE401',
      credits: 3,
      gradeStatus: 'passed',
    },
    {
      id: 5,
      name: 'Spring Boot',
      code: 'SB501',
      credits: 4,
      gradeStatus: 'pending',
    },
  ];

  getCourses(): Observable<Course[]> {
    return of(this.courses);
  }
}
