import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppStateService } from '../../core/services/app-state.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { CategoryBadgeComponent } from '../../shared/category-badge/category-badge.component';
import { SafeImageComponent } from '../../shared/safe-image/safe-image.component';
import { MenuArtPreviewComponent } from '../../shared/menu-art-preview/menu-art-preview.component';
import { cartItemKey, extrasTotal } from '../../core/data/cart-utils';
import type { Extra, ModoRecebimento, FormaPagamento } from '../../core/models/models';

@Component({
  selector: 'app-cardapio',
  standalone: true,
  imports: [RouterLink, FormsModule, CategoryBadgeComponent, SafeImageComponent, MenuArtPreviewComponent],
  template: `
    <div class="page">
      <div class="row between wrap gap-2" style="margin-bottom:20px">
        <div>
          <h1>Cardápio do Dia</h1>
          <p class="muted" style="margin-top:4px">{{ pratosHoje().length }} pratos disponíveis hoje</p>
        </div>
        <button class="btn btn-primary" (click)="cartOpen.set(true)" style="position:relative">
          Carrinho
          @if (appState.cartCount() > 0) {
            <span class="cart-count">{{ appState.cartCount() }}</span>
          }
        </button>
      </div>

      @if (isGuest) {
        <div class="banner">
          Bem-vindo ao <strong>{{ appState.settings().nome }}</strong>! Escolha seus pratos e adicione ao
          carrinho para fazer o pedido.
        </div>
      }
      @if (isAdmin) {
        <div class="banner admin">
          Para alterar os pratos do cardápio, vá em <a routerLink="/pratos">Pratos</a> e use o checkbox
          <strong>Cardápio do dia</strong>. Depois, gere a arte em <a routerLink="/arte">Arte</a>.
        </div>
      }

      @if (pratosHoje().length === 0) {
        <div class="empty">
          <p style="font-weight:600">Nenhum prato no cardápio hoje.</p>
          @if (isAdmin) {
            <p class="muted" style="margin-top:6px; font-size:13px">
              Vá em Pratos e marque o checkbox "Cardápio do dia" nos pratos desejados.
            </p>
          }
        </div>
      } @else {
        @if (isAdmin) {
          <div style="margin-bottom:28px; display:flex; justify-content:center">
            <app-menu-art-preview [pratos]="pratosHoje()" [settings]="appState.settings()" />
          </div>
        }

        <div class="grid">
          @for (prato of pratosHoje(); track prato.id) {
            <div class="card dish-card">
              <div class="dish-media">
                <app-safe-image [src]="prato.imagem" [alt]="prato.nome" />
              </div>
              <div class="dish-body">
                <div class="row between gap-2">
                  <label class="row gap-2" style="align-items:center; cursor:pointer; flex:1; min-width:0">
                    <input
                      type="checkbox"
                      class="checkbox"
                      [checked]="cartQty(prato.id) > 0"
                      (change)="toggleSelecionado(prato.id)"
                    />
                    <h3 style="font-size:15px">{{ prato.nome }}</h3>
                  </label>
                  <app-category-badge [category]="prato.categoria" />
                </div>
                <p class="muted" style="font-size:12.5px; margin-top:6px; line-height:1.5">
                  {{ prato.descricao }}
                </p>
                @if (prato.acompanhamentos.length > 0) {
                  <p class="muted" style="font-size:11.5px; margin-top:4px">
                    Acomp.: {{ prato.acompanhamentos.join(', ') }}
                  </p>
                }

                <div class="extras-box">
                  <p style="font-size:11px; font-weight:600">Pratos extras</p>
                  <div class="extras-list">
                    @for (extra of appState.extras; track extra.id) {
                      <label class="extra-chip" [class.on]="isExtraSelected(prato.id, extra)">
                        <input
                          type="checkbox"
                          [checked]="isExtraSelected(prato.id, extra)"
                          (change)="toggleExtra(prato.id, extra)"
                        />
                        {{ extra.nome }} · +R$ {{ extra.preco.toFixed(2) }}
                      </label>
                    }
                  </div>
                </div>

                <div class="row between" style="margin-top:auto; padding-top:10px; border-top:1px solid var(--paper-line)">
                  <span class="mono" style="font-weight:700; color:var(--brick-dark); font-size:16px">
                    R$ {{ prato.preco.toFixed(2) }}
                  </span>

                  @if (cartQty(prato.id) > 0) {
                    <div class="row gap-2">
                      <button class="btn-ghost btn-icon" (click)="decreaseFromCart(prato.id)">−</button>
                      <span style="font-weight:600; width:16px; text-align:center">{{ cartQty(prato.id) }}</span>
                      <button class="btn-ghost btn-icon" (click)="addToCart(prato.id)">+</button>
                    </div>
                  } @else {
                    <button class="btn btn-primary btn-sm" (click)="addToCart(prato.id)">Adicionar</button>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>

    @if (cartOpen()) {
      <div class="overlay" (click)="cartOpen.set(false)">
        <div class="drawer" (click)="$event.stopPropagation()">
          <div class="row between" style="padding:18px 20px; border-bottom:1px solid var(--paper-line)">
            <h2 style="font-size:17px">Seu carrinho</h2>
            <button class="btn-ghost btn-icon" (click)="cartOpen.set(false)">✕</button>
          </div>

          <div class="drawer-body">
            @if (appState.cart().length === 0) {
              <p class="muted" style="text-align:center; padding:40px 0">Seu carrinho está vazio.</p>
            } @else {
              @for (item of appState.cart(); track keyOf(item)) {
                <div class="cart-item" [class.deselected]="!isItemSelected(item)">
                  <div class="row between gap-2">
                    <label class="row gap-2" style="align-items:center; cursor:pointer; flex:1; min-width:0">
                      <input
                        type="checkbox"
                        class="checkbox"
                        [checked]="isItemSelected(item)"
                        (change)="toggleItemSelected(item)"
                      />
                      <span style="font-weight:600; font-size:13.5px">{{ item.prato.nome }}</span>
                    </label>
                    <button class="btn-ghost" style="font-size:11px" (click)="removeCartItem(item)">Remover</button>
                  </div>
                  @if (item.extras && item.extras.length > 0) {
                    <p class="muted" style="font-size:11px; margin-top:2px">
                    + {{ getExtrasNames(item.extras) }}
                    </p>
                  }
                  <div class="row between" style="margin-top:8px">
                    <div class="row gap-2">
                      <button class="btn-ghost btn-icon" (click)="setCartQty(item, item.quantidade - 1)">−</button>
                      <span style="font-weight:600; width:16px; text-align:center">{{ item.quantidade }}</span>
                      <button class="btn-ghost btn-icon" (click)="setCartQty(item, item.quantidade + 1)">+</button>
                    </div>
                    <span class="mono" style="font-weight:700; font-size:13px">
                      R$ {{ ((item.prato.preco + extrasSum(item.extras)) * item.quantidade).toFixed(2) }}
                    </span>
                  </div>
                </div>
              }

              <div class="field" style="margin-top:16px">
                <label>Como vai receber?</label>
                <select class="input" [(ngModel)]="modoRecebimento" name="modo">
                  <option value="retirada">Retirar no balcão</option>
                  <option value="entrega">Entrega</option>
                  <option value="no_local">Comer no local</option>
                </select>
              </div>
              @if (modoRecebimento === 'entrega') {
                <div class="field" style="margin-top:10px">
                  <label>Endereço de entrega</label>
                  <input class="input" [(ngModel)]="endereco" name="endereco" placeholder="Rua, número, bairro" />
                </div>
              }
              <div class="field" style="margin-top:10px">
                <label>Forma de pagamento</label>
                <select class="input" [(ngModel)]="formaPagamento" name="pagamento">
                  <option value="pix">Pix</option>
                  <option value="credito">Cartão de crédito</option>
                  <option value="debito">Cartão de débito</option>
                  <option value="dinheiro">Dinheiro</option>
                </select>
              </div>
            }
          </div>

          @if (appState.cart().length > 0) {
            <div class="drawer-footer">
              <div class="row between" style="margin-bottom:12px">
                <span class="muted" style="font-size:13px">
                  Total <span style="font-size:11px">({{ selectedCount() }} selecionado(s))</span>
                </span>
                <span class="mono" style="font-weight:700; font-size:18px">R$ {{ selectedTotal().toFixed(2) }}</span>
              </div>
              <button class="btn btn-primary" style="width:100%" [disabled]="selectedCount() === 0" (click)="checkout()">
                Finalizar pedido
              </button>
              <button class="btn btn-ghost" style="width:100%; margin-top:6px" (click)="appState.clearCart()">
                Esvaziar carrinho
              </button>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: [
    `
      .banner {
        margin-bottom: 20px;
        background: var(--paper-card);
        border: 1px solid var(--paper-line);
        border-radius: var(--radius-md);
        padding: 12px 16px;
        font-size: 13.5px;
      }
      .banner.admin {
        background: var(--brick-tint);
        border-color: color-mix(in srgb, var(--brick) 30%, transparent);
      }
      .empty {
        text-align: center;
        padding: 80px 0;
        color: var(--ink-soft);
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 18px;
      }
      .dish-card {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .dish-media {
        height: 140px;
        background: var(--pine-tint);
        overflow: hidden;
      }
      .dish-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        flex: 1;
        gap: 4px;
      }
      .extras-box {
        margin-top: 10px;
        background: var(--paper);
        border: 1px solid var(--paper-line);
        border-radius: var(--radius-sm);
        padding: 8px 10px;
      }
      .extras-list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 6px;
      }
      .extra-chip {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 10.5px;
        border: 1px solid var(--paper-line);
        border-radius: 999px;
        padding: 4px 8px;
        background: #fff;
        cursor: pointer;
      }
      .extra-chip.on {
        border-color: var(--brick);
        background: var(--brick-tint);
        color: var(--brick-dark);
        font-weight: 600;
      }
      .cart-count {
        position: absolute;
        top: -8px;
        right: -8px;
        background: var(--ink);
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        width: 18px;
        height: 18px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(36, 28, 20, 0.4);
        z-index: 100;
        display: flex;
        justify-content: flex-end;
      }
      .drawer {
        width: 100%;
        max-width: 400px;
        background: var(--paper-card);
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .drawer-body {
        flex: 1;
        overflow-y: auto;
        padding: 16px 20px;
      }
      .cart-item {
        border: 1px solid var(--paper-line);
        border-radius: var(--radius-sm);
        padding: 10px 12px;
        margin-bottom: 10px;
        transition: opacity 0.15s ease;
      }
      .cart-item.deselected {
        opacity: 0.5;
      }
      .checkbox {
        width: 18px;
        height: 18px;
        accent-color: var(--brick);
        flex-shrink: 0;
      }
      .drawer-footer {
        border-top: 1px solid var(--paper-line);
        padding: 16px 20px;
      }
    `,
  ],
})
export class CardapioComponent {
  protected readonly appState = inject(AppStateService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  protected readonly cartOpen = signal(false);
  protected readonly selectedExtras = signal<Record<string, Extra[]>>({});
  // chaves dos itens desmarcados no carrinho (por padrão todos ficam marcados)
  protected readonly deselectedKeys = signal<Set<string>>(new Set());

  protected modoRecebimento: ModoRecebimento = 'retirada';
  protected endereco = '';
  protected formaPagamento: FormaPagamento = 'pix';

  get isGuest() {
    return this.auth.user()?.role === 'guest';
  }
  get isAdmin() {
    return this.auth.user()?.role === 'admin';
  }

  pratosHoje() {
    return this.appState.pratosNoCardapioHoje();
  }

  private extrasFor(pratoId: string): Extra[] {
    return this.selectedExtras()[pratoId] ?? [];
  }

  isExtraSelected(pratoId: string, extra: Extra) {
    return this.extrasFor(pratoId).some((e) => e.id === extra.id);
  }

  toggleExtra(pratoId: string, extra: Extra) {
    this.selectedExtras.update((map) => {
      const current = map[pratoId] ?? [];
      const next = current.some((e) => e.id === extra.id)
        ? current.filter((e) => e.id !== extra.id)
        : [...current, extra];
      return { ...map, [pratoId]: next };
    });
  }

  extrasSum(extras: Extra[]) {
    return extrasTotal(extras);
  }

  cartQty(pratoId: string): number {
    const extras = this.extrasFor(pratoId);
    const key = cartItemKey(pratoId, extras);
    const item = this.appState.cart().find((i) => cartItemKey(i.prato.id, i.extras) === key);
    return item?.quantidade ?? 0;
  }

  addToCart(pratoId: string) {
    const prato = this.appState.pratos().find((p) => p.id === pratoId);
    if (!prato) return;
    this.appState.addToCart(prato, this.extrasFor(pratoId));
  }

  toggleSelecionado(pratoId: string) {
    if (this.cartQty(pratoId) > 0) {
      const key = cartItemKey(pratoId, this.extrasFor(pratoId));
      this.appState.removeFromCart(key);
    } else {
      this.addToCart(pratoId);
    }
  }

  decreaseFromCart(pratoId: string) {
    const extras = this.extrasFor(pratoId);
    const key = cartItemKey(pratoId, extras);
    const item = this.appState.cart().find((i) => cartItemKey(i.prato.id, i.extras) === key);
    if (!item) return;
    this.appState.updateCartQty(key, item.quantidade - 1);
  }

  setCartQty(item: { prato: { id: string }; extras: Extra[] }, qty: number) {
    const key = cartItemKey(item.prato.id, item.extras);
    this.appState.updateCartQty(key, qty);
  }

  removeCartItem(item: { prato: { id: string }; extras: Extra[] }) {
    const key = cartItemKey(item.prato.id, item.extras);
    this.appState.removeFromCart(key);
  }

  keyOf(item: { prato: { id: string }; extras: Extra[] }) {
    return cartItemKey(item.prato.id, item.extras);
  }

  isItemSelected(item: { prato: { id: string }; extras: Extra[] }) {
    return !this.deselectedKeys().has(this.keyOf(item));
  }

  toggleItemSelected(item: { prato: { id: string }; extras: Extra[] }) {
    const key = this.keyOf(item);
    this.deselectedKeys.update((set) => {
      const next = new Set(set);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  private selectedItems() {
    return this.appState.cart().filter((item) => this.isItemSelected(item));
  }

  selectedCount(): number {
    return this.selectedItems().reduce((sum, item) => sum + item.quantidade, 0);
  }

  selectedTotal(): number {
    return this.selectedItems().reduce(
      (sum, item) => sum + (item.prato.preco + this.extrasSum(item.extras)) * item.quantidade,
      0
    );
  }

  
  getExtrasNames(extras: Extra[] | undefined): string {
    if (!extras || extras.length === 0) {
      return '';
    }
    return extras.map(e => e.nome).join(', ');
  }

  checkout() {
    const items = this.selectedItems();
    if (items.length === 0) {
      this.toast.error('Selecione ao menos um prato para finalizar o pedido.');
      return;
    }
    if (this.modoRecebimento === 'entrega' && !this.endereco.trim()) {
      this.toast.error('Informe o endereço de entrega.');
      return;
    }
    const user = this.auth.user();
    this.appState.addPedido({
      items,
      status: 'novo',
      tipo: user?.role === 'mensalista' ? 'mensalista' : 'avulso',
      clienteNome: user?.role === 'mensalista' ? user.nome : undefined,
      total: this.selectedTotal(),
      modoRecebimento: this.modoRecebimento,
      enderecoEntrega: this.modoRecebimento === 'entrega' ? this.endereco : undefined,
      formaPagamento: user?.role === 'mensalista' ? 'mensalista' : this.formaPagamento,
    });
    // remove apenas os itens que entraram no pedido; itens desmarcados continuam no carrinho
    for (const item of items) {
      this.appState.removeFromCart(this.keyOf(item));
    }
    this.deselectedKeys.set(new Set());
    this.cartOpen.set(false);
    this.toast.success('Pedido enviado! Acompanhe em Pedidos.');
  }
}
