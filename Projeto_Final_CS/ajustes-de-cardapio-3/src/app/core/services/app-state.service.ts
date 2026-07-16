import { Injectable, computed, effect, signal } from '@angular/core';
import {
  extras as extrasIniciais,
  mensalistasIniciais,
  pedidosIniciais,
  pratosIniciais,
  vendasIniciais,
  defaultSettings,
} from '../data/mock-data';
import { cartItemKey, cartTotal as calcCartTotal, cartCount as calcCartCount } from '../data/cart-utils';
import type { CartItem, Extra, Mensalista, Pedido, Prato, Settings, Venda } from '../models/models';

const STORAGE_KEY = 'cantinho.app-state.v1';

const PRATOS_REMOVIDOS = new Set(['p1', 'c2', 'g3', 'b3', 'sb1']);

interface PersistedShape {
  pratos: Prato[];
  pedidos: Pedido[];
  mensalistas: Mensalista[];
  cardapioDia: string[];
  settings: Settings;
}

function reviveDates(pedidos: Pedido[]): Pedido[] {
  return pedidos.map((p) => ({ ...p, criadoEm: new Date(p.criadoEm) }));
}

function reviveMensalistas(mensalistas: Mensalista[]): Mensalista[] {
  return mensalistas.map((m) => ({ ...m, criadoEm: new Date(m.criadoEm) }));
}

@Injectable({ providedIn: 'root' })
export class AppStateService {
  readonly extras: Extra[] = extrasIniciais;

  readonly pratos = signal<Prato[]>(pratosIniciais);
  readonly pedidos = signal<Pedido[]>(pedidosIniciais);
  readonly mensalistas = signal<Mensalista[]>(mensalistasIniciais);
  readonly vendas = signal<Venda[]>(vendasIniciais);
  readonly cardapioDia = signal<string[]>([]);
  readonly settings = signal<Settings>(defaultSettings);
  readonly cart = signal<CartItem[]>([]);

  readonly cartTotal = computed(() => calcCartTotal(this.cart()));
  readonly cartCount = computed(() => calcCartCount(this.cart()));

  readonly pratosNoCardapioHoje = computed(() =>
    this.pratos()
      .filter((p) => this.cardapioDia().includes(p.id) && p.disponivel)
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' }))
  );

  constructor() {
    this.hydrate();
    effect(() => {
      const snapshot: PersistedShape = {
        pratos: this.pratos(),
        pedidos: this.pedidos(),
        mensalistas: this.mensalistas(),
        cardapioDia: this.cardapioDia(),
        settings: this.settings(),
      };
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      }
    });
  }

  private hydrate() {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as PersistedShape;
      if (parsed.pratos?.length) {
        this.pratos.set(parsed.pratos.filter((p) => !PRATOS_REMOVIDOS.has(p.id)));
      }
      if (parsed.pedidos) this.pedidos.set(reviveDates(parsed.pedidos));
      if (parsed.mensalistas) this.mensalistas.set(reviveMensalistas(parsed.mensalistas));
      if (parsed.cardapioDia) {
        this.cardapioDia.set(parsed.cardapioDia.filter((id) => !PRATOS_REMOVIDOS.has(id)));
      }
      if (parsed.settings) this.settings.set(parsed.settings);
    } catch {
      /* estado corrompido — ignora e usa os valores padrão */
    }
  }

  // ---------- pratos ----------
  addPrato(data: Omit<Prato, 'id'>) {
    const prato: Prato = { ...data, id: `p${Date.now()}` };
    this.pratos.update((list) => [...list, prato]);
  }

  updatePrato(prato: Prato) {
    this.pratos.update((list) => list.map((p) => (p.id === prato.id ? prato : p)));
  }

  deletePrato(id: string) {
    this.pratos.update((list) => list.filter((p) => p.id !== id));
    this.cardapioDia.update((list) => list.filter((pratoId) => pratoId !== id));
  }

  toggleCardapioDia(pratoId: string) {
    this.cardapioDia.update((list) =>
      list.includes(pratoId) ? list.filter((id) => id !== pratoId) : [...list, pratoId]
    );
  }

  clearCardapioDia() {
    this.cardapioDia.set([]);
  }

  // ---------- pedidos ----------
  addPedido(data: Omit<Pedido, 'id' | 'numero' | 'criadoEm'>) {
    const numero = 1000 + this.pedidos().length + 1;
    const pedido: Pedido = { ...data, id: `ord${Date.now()}`, numero, criadoEm: new Date() };
    this.pedidos.update((list) => [pedido, ...list]);
    return pedido;
  }

  updatePedidoStatus(id: string, status: Pedido['status']) {
    this.pedidos.update((list) => list.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  // ---------- mensalistas ----------
  addMensalista(data: Omit<Mensalista, 'id' | 'criadoEm'>) {
    const mensalista: Mensalista = { ...data, id: `m${Date.now()}`, criadoEm: new Date() };
    this.mensalistas.update((list) => [...list, mensalista]);
  }

  updateMensalista(mensalista: Mensalista) {
    this.mensalistas.update((list) => list.map((m) => (m.id === mensalista.id ? mensalista : m)));
  }

  deleteMensalista(id: string) {
    this.mensalistas.update((list) => list.filter((m) => m.id !== id));
  }

  // ---------- carrinho ----------
  addToCart(prato: Prato, extras: Extra[] = []) {
    const key = cartItemKey(prato.id, extras);
    this.cart.update((list) => {
      const existing = list.find((i) => cartItemKey(i.prato.id, i.extras) === key);
      if (existing) {
        return list.map((i) =>
          cartItemKey(i.prato.id, i.extras) === key ? { ...i, quantidade: i.quantidade + 1 } : i
        );
      }
      return [...list, { prato, quantidade: 1, extras }];
    });
  }

  updateCartQty(key: string, quantidade: number) {
    if (quantidade <= 0) {
      this.removeFromCart(key);
      return;
    }
    this.cart.update((list) =>
      list.map((i) => (cartItemKey(i.prato.id, i.extras) === key ? { ...i, quantidade } : i))
    );
  }

  removeFromCart(key: string) {
    this.cart.update((list) => list.filter((i) => cartItemKey(i.prato.id, i.extras) !== key));
  }

  clearCart() {
    this.cart.set([]);
  }

  // ---------- configurações ----------
  updateSettings(settings: Settings) {
    this.settings.set(settings);
  }
}
