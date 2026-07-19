import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CourseCardComponent } from '../../components/course-card/course-card';

import { Course } from '../../models/course';
import { CourseService } from '../../services/course';
import { EnrollmentService } from '../../services/enrollment';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list.html',
})
export class CourseListComponent implements OnInit {
  isLoading = true;

  selectedCourseId: number | null = null;

  courses: Course[] = [];

  constructor(
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
  ) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe((data) => {
      this.courses = data;

      this.isLoading = false;
    });
  }

  trackByCourseId(index: number, course: Course): number {
    return course.id;
  }

  onEnroll(courseId: number) {
    this.selectedCourseId = courseId;

    const course = this.courses.find((c) => c.id === courseId);

    if (course) {
      this.enrollmentService.enroll(course);
      alert(course.name + ' enrolled successfully');
    }
  }
}
