import { Component, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { passwordMatchValidator } from './Validators/password.validator';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Passwordvalidate');
  UserForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  UserForms() {
    this.UserForm = this.fb.group(
      {
        email: ['', [Validators.required]],
        password: ['', [Validators.required]],
        confirmpassword: [''],
      },
      {
        Validators: passwordMatchValidator('password', 'confirmpassword'),
      }
    );
  }

  ngOnInit(): void {
    this.UserForms();
  }

  onSubmit() {
    if (this.UserForm.valid) {
      console.log('Form Submitted:', this.UserForm.value);
      alert('Registration succesful');
    } else {
      alert('Please fill in all required fields correctly.');
    }
  }
}
