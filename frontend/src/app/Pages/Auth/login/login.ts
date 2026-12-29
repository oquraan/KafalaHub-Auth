import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../../Core/Services/Auth/auth';

@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);

  private authService = inject(Auth);
  private router = inject(Router);

  serverErrore = signal('');
  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  submit() {
    console.log("aaaaaaa")

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched(); return;
    }

    this.serverErrore.set('');

    const body = this.loginForm.getRawValue();
    this.authService.login(body).subscribe({
      next: (v) => {
        console.log(this.authService.payload())

        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin']);
        } else if (this.authService.isCaseOfficer()) {
          this.router.navigate(['/staff']);
        }
        else {
          this.router.navigate(['/sponsor']);
        }
      },
      error: (e) => {
        if (e.status == 401) {
          this.serverErrore.set('Invalid Email or Password');
        }
        else {
          this.serverErrore.set('Something went wrong');
        }
      }
    })
  }

}
