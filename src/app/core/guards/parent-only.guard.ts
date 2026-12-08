import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthRoleService } from '../services/auth-role.service';

export const parentOnlyGuard: CanActivateFn = () => {
  const auth = inject(AuthRoleService);
  const router = inject(Router);

  if (auth.canAccessFamilyDashboard()) {
    return true;
  }

  return router.createUrlTree(['/home']);
};
        