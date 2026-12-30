import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../../Core/Services/Auth/auth';
import { Brand } from '../../../Shared/Components/brand/brand';

@Component({
  imports: [ReactiveFormsModule, RouterLink, Brand],
  selector: 'app-forget-password',
  styleUrl: './forget-password.css',
  templateUrl: './forget-password.html',
})
export class ForgetPassword {


  private fb = inject(FormBuilder);
  private authService = inject(Auth);

  loading = signal(false);
  serverError = signal('');
  successMessage = signal('');
  forgotForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });




  submit() {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverError.set('');
    this.successMessage.set('');

    const body = this.forgotForm.getRawValue();
    this.authService.forgotPassword(body).subscribe({
      next: (res) => {
        console.log("res")
        console.log(res)
        this.loading.set(false);
        this.successMessage.set(
          res?.message || 'If this email is registered, a reset link has been sent.',
        );
        this.forgotForm.reset();
      },
      error: (e) => {
        this.loading.set(false);
        this.serverError.set(e.error?.message ?? 'Something went wrong. Please try again.');
      },
    });
  }







}
