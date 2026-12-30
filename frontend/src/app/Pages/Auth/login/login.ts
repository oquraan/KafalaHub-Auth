import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../../../Core/Services/Auth/auth';
import { Brand } from '../../../Shared/Components/brand/brand';

@Component({
  imports: [ReactiveFormsModule, RouterLink, Brand],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);

  private authService = inject(Auth);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  justRegistered = signal(this.route.snapshot.queryParamMap.has('registered'));
  passwordReset = signal(this.route.snapshot.queryParamMap.has('reset'));
  loading = signal(false);
  serverErrore = signal('');
  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  submit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.justRegistered.set(false);
    this.passwordReset.set(false);
    this.serverErrore.set('');

    const body = this.loginForm.getRawValue();
    this.authService.login(body).subscribe({
      next: () => {
        this.loading.set(false);
        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin']);
        } else if (this.authService.isCaseOfficer()) {
          this.router.navigate(['/staff']);
        } else {
          this.router.navigate(['/sponsor']);
        }
      },
      error: (e) => {
        this.loading.set(false);
        if (e.status == 401) {
          this.serverErrore.set('Invalid email or password');
        } else {
          this.serverErrore.set('Something went wrong');
        }
      },
    });
  }

}
