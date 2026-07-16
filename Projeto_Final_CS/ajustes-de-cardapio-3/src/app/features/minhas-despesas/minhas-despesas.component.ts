import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AppStateService } from '../../core/services/app-state.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-minhas-despesas',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="page">
      <h1>Minhas Despesas</h1>
      <p class="muted" style="margin-top:4px">Seu histórico de pedidos e gastos como mensalista.</p>

      <div class="summary-row">
        <div class="card summary">
          <p class="eyebrow">Total gasto</p>
          <p class="big mono">R$ {{ totalGasto().toFixed(2) }}</p>
        </div>
        <div class="card summary">
          <p class="eyebrow">Pedidos feitos</p>
          <p class="big mono">{{ meusPedidos().length }}</p>
        </div>
      </div>

      <div class="card" style="margin-top:20px">
        @if (meusPedidos().length === 0) {
          <p class="muted" style="text-align:center; padding:40px 0">Você ainda não fez nenhum pedido.</p>
        } @else {
          @for (pedido of meusPedidos(); track pedido.id) {
            <div class="order-row">
              <div class="row between">
                <span class="mono" style="font-weight:700">#{{ pedido.numero }}</span>
                <span class="muted" style="font-size:12px">{{ pedido.criadoEm | date: 'dd/MM/yyyy HH:mm' }}</span>
              </div>
              <ul class="items">
                @for (item of pedido.items; track item.prato.id) {
                  <li>{{ item.quantidade }}× {{ item.prato.nome }}</li>
                }
              </ul>
              <div class="row between" style="margin-top:6px">
                <span class="status">{{ statusLabel[pedido.status] }}</span>
                <span class="mono" style="font-weight:700; color:var(--brick-dark)">R$ {{ pedido.total.toFixed(2) }}</span>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `,
  styles: [
    `
      .summary-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 14px;
        margin-top: 20px;
      }
      .summary {
        padding: 16px 18px;
      }
      .big {
        font-size: 26px;
        font-weight: 700;
        margin-top: 4px;
      }
      .order-row {
        padding: 16px 20px;
        border-bottom: 1px solid var(--paper-line);
      }
      .order-row:last-child {
        border-bottom: none;
      }
      .items {
        list-style: none;
        margin: 8px 0 0;
        padding: 0;
        font-size: 12.5px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .status {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--sage-dark);
      }
    `,
  ],
})
export class MinhasDespesasComponent {
  private readonly appState = inject(AppStateService);
  private readonly auth = inject(AuthService);

  protected readonly statusLabel = {
    novo: 'Novo',
    preparo: 'Em preparo',
    pronto: 'Pronto',
    entregue: 'Entregue',
  };

  meusPedidos() {
    const user = this.auth.user();
    return this.appState
      .pedidos()
      .filter((p) => p.tipo === 'mensalista' && (!user?.nome || p.clienteNome === user.nome))
      .sort((a, b) => b.criadoEm.getTime() - a.criadoEm.getTime());
  }

  totalGasto() {
    return this.meusPedidos().reduce((sum, p) => sum + p.total, 0);
  }
}
