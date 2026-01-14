import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-staff',
  templateUrl: './create-staff.component.html',
  styleUrls: ['./create-staff.component.scss']
})
export class CreateStaffComponent {
  form: FormGroup;
  activeStep = 'kyc';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.form = this.fb.group({
      role: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
      phone: ['', Validators.required],
      dob: [''],
      bloodGroup: [''],
      joiningDate: [''],
      gender: ['female'],
      fatherName: [''],
      motherName: [''],
      spouseName: ['']
    });
  }

  setStep(step: string): void {
    this.activeStep = step;
  }

  setGender(gender: string): void {
    this.form.patchValue({ gender });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  submit(): void {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
      // Navigate back to users list after successful submission
      this.router.navigate(['/users']);
    }
  }
}
