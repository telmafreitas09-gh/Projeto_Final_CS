import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { guestOnlyGuard } from './core/guards/guest-only.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    canActivate: [guestOnlyGuard],
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/dashboard-layout/dashboard-layout.component').then(
        (m) => m.DashboardLayoutComponent
      ),
    children: [
      {
        path: 'cardapio',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/cardapio/cardapio.component').then((m) => m.CardapioComponent),
      },
      {
        path: 'cardapio-dia',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/cardapio/cardapio.component').then((m) => m.CardapioComponent),
      },
      {
        path: 'pratos',
        canActivate: [roleGuard],
        loadComponent: () => import('./features/pratos/pratos.component').then((m) => m.PratosComponent),
      },
      {
        path: 'arte',
        canActivate: [roleGuard],
        loadComponent: () => import('./features/arte/arte.component').then((m) => m.ArteComponent),
      },
      {
        path: 'pedidos',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/pedidos/pedidos.component').then((m) => m.PedidosComponent),
      },
      {
        path: 'mensalistas',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/mensalistas/mensalistas.component').then((m) => m.MensalistasComponent),
      },
      {
        path: 'vendas',
        canActivate: [roleGuard],
        loadComponent: () => import('./features/vendas/vendas.component').then((m) => m.VendasComponent),
      },
      {
        path: 'configuracoes',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/configuracoes/configuracoes.component').then(
            (m) => m.ConfiguracoesComponent
          ),
      },
      {
        path: 'minhas-despesas',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/minhas-despesas/minhas-despesas.component').then(
            (m) => m.MinhasDespesasComponent
          ),
      },
      {
        path: 'privacidade',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/privacidade/privacidade.component').then((m) => m.PrivacidadeComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
