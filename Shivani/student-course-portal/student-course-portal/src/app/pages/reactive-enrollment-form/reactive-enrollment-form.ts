import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  FormControl,
  AbstractControl,
  ValidationErrors,
  AsyncValidatorFn,
} from '@angular/forms';

@Component({
  selector: 'app-reactive-enrollment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-enrollment-form.html',
  styleUrl: './reactive-enrollment-form.css',
})
export class ReactiveEnrollmentFormComponent {
  enrollForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.enrollForm = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(3)]],

      studentEmail: [
        '',
        {
          validators: [Validators.required, Validators.email],
          asyncValidators: [this.emailValidator()],
          updateOn: 'blur',
        },
      ],

      courseId: ['', [Validators.required, this.noCourseCode]],

      preferredSemester: ['Odd', Validators.required],

      agreeToTerms: [false, Validators.requiredTrue],

      additionalCourses: this.fb.array<FormControl>([]),
    });
  }

  noCourseCode(control: AbstractControl): ValidationErrors | null {
    if (control.value && control.value.toString().startsWith('XX')) {
      return { noCourseCode: true };
    }

    return null;
  }

  emailValidator(): AsyncValidatorFn {
    return (control: AbstractControl) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          if (control.value?.includes('test@')) {
            resolve({ emailTaken: true });
          } else {
            resolve(null);
          }
        }, 800);
      });
    };
  }

  get additionalCourses(): FormArray<FormControl> {
    return this.enrollForm.get('additionalCourses') as FormArray<FormControl>;
  }

  addCourse() {
    this.additionalCourses.push(new FormControl('', Validators.required));
  }

  removeCourse(index: number) {
    this.additionalCourses.removeAt(index);
  }

  onSubmit() {
    console.log(this.enrollForm.value);

    console.log(this.enrollForm.getRawValue());

    alert('Enrollment Successful');
  }
}
