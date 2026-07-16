import { Component, inject } from '@angular/core';
import { AppStateService } from '../../core/services/app-state.service';
import type { Pedido, PedidoStatus } from '../../core/models/models';

const COLUMNS: { status: PedidoStatus; label: string }[] = [
  { status: 'novo', label: 'Novo' },
  { status: 'preparo', label: 'Em preparo' },
  { status: 'pronto', label: 'Pronto' },
  { status: 'entregue', label: 'Entregue' },
];

const NEXT_STATUS: Record<PedidoStatus, PedidoStatus | null> = {
  novo: 'preparo',
  preparo: 'pronto',
  pronto: 'entregue',
  entregue: null,
};

const MODO_LABEL: Record<Pedido['modoRecebimento'], string> = {
  entrega: 'Entrega',
  retirada: 'Retirada',
  no_local: 'No local',
};

@Component({
  selector: 'app-pedidos',
  standalone: true,
  template: `
    <div class="page">
      <h1>Pedidos</h1>
      <p class="muted" style="margin-top:4px">Acompanhe o fluxo da cozinha em tempo real.</p>

      <div class="board">
        @for (col of columns; track col.status) {
          <div class="column">
            <div class="column-head">
              <span>{{ col.label }}</span>
              <span class="count">{{ pedidosByStatus(col.status).length }}</span>
            </div>
            <div class="column-body">
              @for (pedido of pedidosByStatus(col.status); track pedido.id) {
                <div class="card order-card">
                  <div class="row between">
                    <span class="mono" style="font-weight:700; font-size:13px">#{{ pedido.numero }}</span>
                    <span class="tag" [class.mensalista]="pedido.tipo === 'mensalista'">
                      {{ pedido.tipo === 'mensalista' ? (pedido.clienteNome ?? 'Mensalista') : 'Avulso' }}
                    </span>
                  </div>
                  <ul class="items">
                    @for (item of pedido.items; track item.prato.id) {
                      <li>{{ item.quantidade }}× {{ item.prato.nome }}</li>
                    }
                  </ul>
                  <div class="row between" style="margin-top:8px; font-size:11px; color:var(--ink-soft)">
                    <span>{{ modoLabel(pedido.modoRecebimento) }}</span>
                    <span class="mono" style="font-weight:700; color:var(--brick-dark)">R$ {{ pedido.total.toFixed(2) }}</span>
                  </div>
                  @if (nextStatus(pedido.status); as next) {
                    <button class="btn btn-secondary btn-sm" style="width:100%; margin-top:10px" (click)="advance(pedido, next)">
                      Marcar como {{ statusLabel(next) }}
                    </button>
                  }
                </div>
              }
              @empty {
                <p class="muted" style="font-size:12px; text-align:center; padding:20px 0">Vazio</p>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .board {
        display: grid;
        grid-template-columns: repeat(4, minmax(220px, 1fr));
        gap: 14px;
        margin-top: 20px;
        overflow-x: auto;
      }
      .column {
        background: var(--paper-card);
        border: 1px solid var(--paper-line);
        border-radius: var(--radius-lg);
        min-width: 220px;
        display: flex;
        flex-direction: column;
        max-height: calc(100vh - 200px);
      }
      .column-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 14px;
        border-bottom: 1px solid var(--paper-line);
        font-weight: 700;
        font-size: 13px;
      }
      .count {
        background: var(--paper);
        border-radius: 999px;
        padding: 1px 8px;
        font-size: 11px;
        color: var(--ink-soft);
      }
      .column-body {
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
      }
      .order-card {
        padding: 12px;
      }
      .tag {
        font-size: 9.5px;
        font-weight: 700;
        text-transform: uppercase;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--paper);
        color: var(--ink-soft);
      }
      .tag.mensalista {
        background: var(--sage-tint);
        color: var(--sage-dark);
      }
      .items {
        list-style: none;
        margin: 8px 0 0;
        padding: 0;
        font-size: 12px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      @media (max-width: 900px) {
        .board {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class PedidosComponent {
  protected readonly appState = inject(AppStateService);
  protected readonly columns = COLUMNS;

  pedidosByStatus(status: PedidoStatus) {
    return this.appState
      .pedidos()
      .filter((p) => p.status === status)
      .sort((a, b) => b.criadoEm.getTime() - a.criadoEm.getTime());
  }

  nextStatus(status: PedidoStatus) {
    return NEXT_STATUS[status];
  }

  statusLabel(status: PedidoStatus) {
    return COLUMNS.find((c) => c.status === status)?.label ?? status;
  }

  modoLabel(modo: Pedido['modoRecebimento']) {
    return MODO_LABEL[modo];
  }

  advance(pedido: Pedido, next: PedidoStatus) {
    this.appState.updatePedidoStatus(pedido.id, next);
  }
}
