import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../Services/Auth/auth';
import { environment } from '../../../environments/environment';

export const authnInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const token = authService.getToken();
  if (!token || !req.url.startsWith(environment.apiUrl + '/')) {
    return next(req);
  }

  const cloneReqquest = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` },
  });
  return next(cloneReqquest);
};
