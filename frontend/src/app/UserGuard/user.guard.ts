
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userGuard: CanActivateFn = () => {
  const router = inject(Router);

  const isLoggedIn =
    sessionStorage.getItem('isUserLoggedIn') === 'true';

  if (isLoggedIn) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
