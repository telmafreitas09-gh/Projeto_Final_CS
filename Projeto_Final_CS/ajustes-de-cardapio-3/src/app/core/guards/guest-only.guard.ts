import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HOME_BY_ROLE } from '../data/routes-config';

/** Se já existe sessão ativa, /login redireciona direto para a home
 *  do papel do usuário em vez de mostrar o formulário de novo. */
export const guestOnlyGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.user();
  if (!user) return true;

  return router.createUrlTree([HOME_BY_ROLE[user.role]]);
};
