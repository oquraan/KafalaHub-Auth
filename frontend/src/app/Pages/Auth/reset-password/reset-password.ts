import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../../../Core/Services/Auth/auth';
import { Brand } from '../../../Shared/Components/brand/brand';

@Component({
  imports: [ReactiveFormsModule, RouterLink, Brand],
  selector: 'app-reset-password',
  styleUrl: './reset-password.css',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  token = this.route.snapshot.queryParamMap.get('token') ?? '';

  loading = signal(false);
  serverError = signal('');
  successMessage = signal('');

  matchPasswords(group: AbstractControl): ValidationErrors | null {
    const password = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password && confirm && password !== confirm ? { mismatch: true } : null;
  }


  resetForm = this.fb.nonNullable.group(
    {
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.matchPasswords },
  );
  submit() {
    if (!this.token) {
      this.serverError.set('Reset token is missing. Please request a new reset link.');
      return;
    }

    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverError.set('');
    this.successMessage.set('');

    const { newPassword } = this.resetForm.getRawValue();
    this.authService.resetPassword({ token: this.token, newPassword }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/login'], { queryParams: { reset: '1' } });
      },
      error: (e) => {
        this.loading.set(false);
        this.serverError.set(
          e.error?.message ?? 'This reset link is invalid or has expired.',
        );
      },
    });
  }
}
