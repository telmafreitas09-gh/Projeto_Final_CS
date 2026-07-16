import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HOME_BY_ROLE, isRouteAllowed } from '../data/routes-config';

/** Barra o acesso a rotas fora da lista permitida para o papel do
 *  usuário logado (ex.: um mensalista tentando abrir /pratos), e
 *  manda para a home do próprio papel em vez de deixar passar. */
export const roleGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.user();
  if (!user) {
    return router.createUrlTree(['/login'], { queryParams: { redirect: state.url } });
  }

  const path = state.url.split('?')[0];
  if (isRouteAllowed(user.role, path)) return true;

  return router.createUrlTree([HOME_BY_ROLE[user.role]]);
};
