import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { HOME_BY_ROLE, ROLE_LABELS } from '../../core/data/routes-config';
import { NavIconComponent, type NavIconName } from '../../shared/nav-icon/nav-icon.component';
import type { UserRole } from '../../core/models/models';

interface NavItem {
  href: string;
  label: string;
  icon: NavIconName;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { href: '/pratos', label: 'Pratos', icon: 'pratos', roles: ['admin'] },
  { href: '/cardapio', label: 'Cardápio do Dia', icon: 'cardapio', roles: ['guest', 'admin'] },
  { href: '/pedidos', label: 'Pedidos', icon: 'pedidos', roles: ['admin'] },
  { href: '/vendas', label: 'Vendas', icon: 'vendas', roles: ['admin'] },
  { href: '/mensalistas', label: 'Mensalistas', icon: 'mensalistas', roles: ['admin'] },
  { href: '/minhas-despesas', label: 'Minhas Despesas', icon: 'vendas', roles: ['mensalista'] },
  { href: '/cardapio-dia', label: 'Cardápio do Dia', icon: 'cardapio', roles: ['mensalista'] },
  { href: '/arte', label: 'Arte', icon: 'arte', roles: ['admin'] },
  { href: '/configuracoes', label: 'Configurações', icon: 'config', roles: ['admin'] },
];

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NavIconComponent],
  template: `
    <aside class="sidebar">
      <div class="top">
        <a [routerLink]="homeHref" class="logo">
          <span class="logo-mark">CS</span>
          <span class="logo-text">Cantinho<br />do Sabor</span>
        </a>

        <button
          class="theme-btn"
          (click)="theme.toggle()"
          [attr.aria-label]="theme.theme() === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'"
          title="Alternar tema"
        >
          <app-nav-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" />
        </button>
      </div>

      <nav class="nav">
        @for (item of visibleItems(); track item.href) {
          <a [routerLink]="item.href" routerLinkActive="active" class="nav-item">
            <app-nav-icon [name]="item.icon" />
            {{ item.label }}
          </a>
        }
      </nav>

      <div class="footer">
        <a routerLink="/privacidade" class="privacy-link">
          <app-nav-icon name="privacidade" />
          Privacidade (LGPD)
        </a>
        <div class="user-row">
          <div class="avatar">{{ initials }}</div>
          <div style="flex:1; min-width:0">
            <p class="user-name">{{ auth.user()?.nome ?? 'Visitante' }}</p>
            <p class="user-role">{{ roleLabel }}</p>
          </div>
          <button class="btn-ghost btn-icon" (click)="logout()" aria-label="Sair">
            <app-nav-icon name="logout" />
          </button>
        </div>
      </div>
    </aside>
  `,
  styles: [
    `
      .sidebar {
        display: flex;
        flex-direction: column;
        width: 232px;
        background: var(--pine);
        color: #fbf6ea;
        flex-shrink: 0;
        min-height: 100vh;
        position: sticky;
        top: 0;
        max-height: 100vh;
      }
      .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18px 16px 6px;
      }
      .logo {
        display: flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        color: inherit;
      }
      .logo-mark {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: var(--brick);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 15px;
        color: #fff8ef;
        flex-shrink: 0;
      }
      .logo-text {
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 14px;
        line-height: 1.25;
      }
      .theme-btn {
        width: 34px;
        height: 34px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(251, 246, 234, 0.2);
        background: rgba(251, 246, 234, 0.06);
        color: #fbf6ea;
        flex-shrink: 0;
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      .theme-btn:hover {
        background: var(--brick);
        border-color: var(--brick);
      }
      .nav {
        flex: 1;
        padding: 8px 12px;
        display: flex;
        flex-direction: column;
        gap: 2px;
        overflow-y: auto;
      }
      .nav-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 12px;
        font-size: 13.5px;
        font-weight: 500;
        color: rgba(251, 246, 234, 0.72);
        text-decoration: none;
        transition: background 0.15s, color 0.15s;
        white-space: nowrap;
      }
      .nav-item:hover {
        background: rgba(251, 246, 234, 0.08);
        color: #fbf6ea;
      }
      .nav-item.active {
        background: var(--brick);
        color: #fff8ef;
      }
      .footer {
        padding: 12px;
        border-top: 1px solid rgba(251, 246, 234, 0.14);
        margin-top: 12px;
      }
      .privacy-link {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 10px;
        font-size: 12px;
        color: rgba(251, 246, 234, 0.6);
        text-decoration: none;
        margin-bottom: 10px;
      }
      .privacy-link:hover {
        background: rgba(251, 246, 234, 0.08);
        color: #fbf6ea;
      }
      .user-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 8px;
      }
      .avatar {
        width: 32px;
        height: 32px;
        border-radius: 999px;
        background: rgba(193, 80, 43, 0.3);
        color: #f4c9a9;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 700;
        flex-shrink: 0;
      }
      .user-name {
        font-size: 12.5px;
        font-weight: 600;
        color: #fbf6ea;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .user-role {
        font-size: 11px;
        color: rgba(251, 246, 234, 0.5);
      }
      .footer .btn-icon {
        color: rgba(251, 246, 234, 0.55);
      }
      .footer .btn-icon:hover {
        color: #fbf6ea;
      }

      /* ---------- responsivo: vira barra superior, sem menu hambúrguer ---------- */
      @media (max-width: 1023px) {
        .sidebar {
          width: 100%;
          min-height: 0;
          max-height: none;
          position: sticky;
          top: 0;
          z-index: 40;
          box-shadow: var(--shadow-pop);
        }
        .top {
          padding: 12px 16px;
        }
        .nav {
          flex-direction: row;
          overflow-x: auto;
          padding: 4px 12px 10px;
          gap: 6px;
        }
        .nav-item {
          padding: 8px 12px;
        }
        .footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 0;
          border-top: 1px solid rgba(251, 246, 234, 0.14);
        }
        .privacy-link {
          margin-bottom: 0;
        }
        .user-row {
          flex: 1;
          max-width: 320px;
        }
      }
    `,
  ],
})
export class SidebarComponent {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);

  get homeHref(): string {
    const role = this.auth.user()?.role ?? 'guest';
    return HOME_BY_ROLE[role];
  }

  get roleLabel(): string {
    return ROLE_LABELS[this.auth.user()?.role ?? 'guest'];
  }

  get initials(): string {
    const name = this.auth.user()?.nome ?? 'Visitante';
    return name
      .split(' ')
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  visibleItems(): NavItem[] {
    const role = this.auth.user()?.role ?? 'guest';
    return NAV_ITEMS.filter((item) => item.roles.includes(role));
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
