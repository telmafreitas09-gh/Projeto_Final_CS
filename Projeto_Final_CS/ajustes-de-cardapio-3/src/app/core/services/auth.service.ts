import { Injectable, computed, signal } from '@angular/core';
import type { AuthUser, Mensalista } from '../models/models';

const STORAGE_KEY = 'cantinho.auth.v1';

export const ADMIN_CREDENTIALS = {
  email: 'admin@cantinho.com',
  password: 'admin123',
} as const;

export const MENSALISTA_DEMO_EMAIL = 'mensalista@demo.com';
export const MENSALISTA_DEMO_PASSWORD = 'mensalista123';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSignal = signal<AuthUser | null>(this.readFromStorage());
  private readonly hydratedSignal = signal(true);

  readonly user = computed(() => this.userSignal());
  readonly hasHydrated = computed(() => this.hydratedSignal());
  readonly isLoggedIn = computed(() => this.userSignal() !== null);

  private readFromStorage(): AuthUser | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }

  private persist(user: AuthUser | null) {
    if (typeof localStorage === 'undefined') return;
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  loginAdmin(email: string, password: string): boolean {
    const ok =
      email.trim().toLowerCase() === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
    if (ok) {
      this.setUser({ role: 'admin', nome: 'Administrador', email: ADMIN_CREDENTIALS.email });
    }
    return ok;
  }

  loginMensalista(email: string, password: string, mensalistas: Mensalista[]): boolean {
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === MENSALISTA_DEMO_EMAIL && password === MENSALISTA_DEMO_PASSWORD) {
      this.setUser({
        role: 'mensalista',
        nome: 'Cliente Demo',
        email: MENSALISTA_DEMO_EMAIL,
        mensalistaId: 'demo-mensalista',
      });
      return true;
    }

    const mensalista = mensalistas.find((m) => m.email.trim().toLowerCase() === normalizedEmail);
    if (!mensalista) return false;
    if (password !== MENSALISTA_DEMO_PASSWORD && password !== mensalista.senha) return false;

    this.setUser({
      role: 'mensalista',
      nome: mensalista.nome,
      email: mensalista.email,
      mensalistaId: mensalista.id,
    });
    return true;
  }

  loginGuest() {
    this.setUser({ role: 'guest', nome: 'Cliente', email: '' });
  }

  private setUser(user: AuthUser) {
    this.userSignal.set(user);
    this.persist(user);
  }

  logout() {
    this.userSignal.set(null);
    this.persist(null);
  }
}
