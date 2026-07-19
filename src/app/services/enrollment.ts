import { Injectable } from '@angular/core';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root',
})
export class EnrollmentService {
  private enrolledCourses: Course[] = [];

  enroll(course: Course) {
    if (!this.enrolledCourses.find((c) => c.id === course.id)) {
      this.enrolledCourses.push(course);
    }
  }

  unenroll(course: Course) {
    this.enrolledCourses = this.enrolledCourses.filter((c) => c.id !== course.id);
  }

  getEnrolledCourses(): Course[] {
    return this.enrolledCourses;
  }
}
