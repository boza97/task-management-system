import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';
import { JwtHelperService } from '../services/jwt-helper.service';

export const authGuard: CanActivateFn = () => {
  const tokenStorage = inject(TokenStorageService);
  const jwtHelper = inject(JwtHelperService);
  const router = inject(Router);

  const token = tokenStorage.get();
  let authenticated = false;

  if (token) {
    try {
      authenticated = !jwtHelper.isExpired(token);
    } catch {
      authenticated = false;
    }
  }

  if (authenticated) {
    return true;
  }

  tokenStorage.clear();
  return router.createUrlTree(['/login']);
};
