import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthResponse, LoginRequest } from '../../../Models/Auth/LoginRequest';
import { RegisterRequest } from '../../../Models/Auth/RegisterRequest';
const CLAIMS = {
  role: 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role',
  email: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
} as const;
@Service()
export class Auth {

  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/Auth`;
  private session = signal<AuthResponse | null>(
    typeof window != 'undefined' ? JSON.parse(localStorage.getItem('session') ?? 'null') : null,
  );
  private router = inject(Router)

  currentSession = this.session.asReadonly();


  forgotPassword(body: { email: string }) {
    return this.http.post<{ message: string }>(`${this.baseUrl}/forgot-password`, body);
  }
  login(body: LoginRequest) {

    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, body).pipe(
      tap((res) => {
        this.session.set(res);
        localStorage.setItem('session', JSON.stringify(res));
      }),
    );
  }

  resetPassword(body: { token: string; newPassword: string }) {
    return this.http.post<{ message: string }>(`${this.baseUrl}/reset-password`, body);
  }
  register(body: RegisterRequest) {
    return this.http.post(`${this.baseUrl}/register`, body);
  }
  isLoggedIn(): boolean {
    const value = this.session();

    if (value === null) return false;
    return !!value && Date.parse(value.expiresAt) > Date.now();
  }


  getToken() {
    return this.isLoggedIn() ? this.session()!.token : null;
  }

  logout() {
    this.session.set(null);
    localStorage.removeItem('session');
    this.router.navigate(['/login'])

  }


  payload = computed(() => {
    const token = this.session()?.token;
    if (!token) return null;

    try {
      return jwtDecode<Record<string, unknown>>(token);
    } catch {
      return null;
    }
  });
  role = computed(
    () => (this.payload()?.[CLAIMS.role] ?? this.payload()?.['role']) as string | undefined,
  ); isAdmin = computed(() => this.role() == 'Admin');
  isSponsor = computed(() => this.role() == 'Sponsor');
  isCaseOfficer = computed(() => this.role() == 'CaseOfficer');
  email = computed(
    () => (this.payload()?.[CLAIMS.email] ?? this.payload()?.['email'] ?? '') as string,
  );
}




















