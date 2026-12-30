import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../Core/Services/Auth/auth';
import { Brand } from '../../../Shared/Components/brand/brand';
import { PhoneNumber } from '../../../Shared/Directive/phone-number';

@Component({
  imports: [RouterLink, PhoneNumber, ReactiveFormsModule, Brand],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);

  loading = signal(false);
  serverErrore = signal('');

  matchPasswords(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password && confirm && password !== confirm ? { mismatch: true } : null;
  }

  regesterForm = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      phoneNumber: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.matchPasswords },
  );

  submit() {
    if (this.regesterForm.invalid) {
      this.regesterForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverErrore.set('');
    const formValue = this.regesterForm.getRawValue();
    const body = {
      fullName: formValue.fullName,
      phoneNumber: formValue.phoneNumber,
      email: formValue.email,
      password: formValue.password,
    };

    this.authService.register(body).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/login'], { queryParams: { registered: '1' } });
      },
      error: (e) => {
        this.loading.set(false);
        if (e.status === 409) {
          this.serverErrore.set('This email is already registered.');
        } else {
          this.serverErrore.set(e.error?.message ?? 'Something went wrong');
        }
      },
    });
  }
}
