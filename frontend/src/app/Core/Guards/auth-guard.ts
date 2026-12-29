import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../Services/Auth/auth';
type Role = 'Admin' | 'Sponsor' | 'CaseOfficer';
export const authGuard = (...allowedRoles: Role[]): CanActivateFn => {
  return (route, state) => {



    const authService = inject(Auth);
    const router = inject(Router);

    if (!authService.isLoggedIn()) {

      return router.createUrlTree(['/login']);
    }
    if (allowedRoles.length === 0) {
      return true;
    }
    const userRole = authService.role() as Role | undefined;
    if (userRole && allowedRoles.includes(userRole)) {
      return true;
    }

    return router.createUrlTree(['/login']);
  };
}