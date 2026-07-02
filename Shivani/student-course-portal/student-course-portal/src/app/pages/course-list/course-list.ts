import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCardComponent } from '../../components/course-card/course-card';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list.html',
})
export class CourseListComponent implements OnInit {
  isLoading = true;

  selectedCourseId: number | null = null;

  courses = [
    { id: 1, name: 'Angular', code: 'ANG101', credits: 3, gradeStatus: 'passed' },
    { id: 2, name: 'Java', code: 'JAVA201', credits: 4, gradeStatus: 'failed' },
    { id: 3, name: 'Python', code: 'PY301', credits: 2, gradeStatus: 'pending' },
    { id: 4, name: 'React', code: 'RE401', credits: 4, gradeStatus: 'passed' },
    { id: 5, name: 'SQL', code: 'SQL501', credits: 3, gradeStatus: 'pending' },
  ];

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 1500);
  }

  trackByCourseId(index: number, course: any): number {
    return course.id; // improves performance by preventing re-render of unchanged DOM nodes
  }

  onEnroll(courseId: number) {
    this.selectedCourseId = courseId;
  }
}
