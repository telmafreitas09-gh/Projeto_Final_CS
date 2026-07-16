import type { UserRole } from '../models/models';

export const HOME_BY_ROLE: Record<UserRole, string> = {
  guest: '/cardapio',
  mensalista: '/minhas-despesas',
  admin: '/pratos',
};

/** Prefixos de rota liberados para cada papel. Usado pelo roleGuard —
 *  qualquer rota fora dessa lista é barrada e o usuário é redirecionado
 *  para a home do próprio papel. */
export const ALLOWED_ROUTES: Record<UserRole, string[]> = {
  guest: ['/cardapio', '/privacidade'],
  mensalista: ['/minhas-despesas', '/cardapio-dia', '/privacidade'],
  admin: [
    '/pratos',
    '/cardapio',
    '/pedidos',
    '/vendas',
    '/mensalistas',
    '/arte',
    '/configuracoes',
    '/privacidade',
  ],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  guest: 'Cliente',
  mensalista: 'Mensalista',
  admin: 'Administrador',
};

export function isRouteAllowed(role: UserRole, pathname: string): boolean {
  const allowed = ALLOWED_ROUTES[role] ?? [];
  return allowed.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}
