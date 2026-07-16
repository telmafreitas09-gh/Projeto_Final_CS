import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AppStateService } from '../../core/services/app-state.service';

@Component({
  selector: 'app-vendas',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="page">
      <h1>Vendas</h1>
      <p class="muted" style="margin-top:4px">Resumo de vendas por dia e por prato.</p>

      <div class="summary-row">
        <div class="card summary">
          <p class="eyebrow">Total no período</p>
          <p class="big mono">R$ {{ totalGeral().toFixed(2) }}</p>
        </div>
        <div class="card summary">
          <p class="eyebrow">Itens vendidos</p>
          <p class="big mono">{{ totalItens() }}</p>
        </div>
        <div class="card summary">
          <p class="eyebrow">Ticket médio</p>
          <p class="big mono">R$ {{ ticketMedio().toFixed(2) }}</p>
        </div>
      </div>

      <div class="card" style="padding:20px; margin-top:20px">
        <p style="font-weight:600; margin-bottom:16px">Faturamento por dia</p>
        <div class="chart">
          @for (day of byDay(); track day.date) {
            <div class="bar-col">
              <span class="mono bar-value">R$ {{ day.total.toFixed(0) }}</span>
              <div class="bar" [style.height.%]="barHeight(day.total)"></div>
              <span class="bar-label">{{ day.label }}</span>
            </div>
          }
        </div>
      </div>

      <div class="table-wrap card" style="margin-top:20px">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Prato</th>
              <th>Qtd.</th>
              <th>Tipo</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            @for (v of vendasOrdenadas(); track v.id) {
              <tr>
                <td class="mono">{{ v.data | date: 'dd/MM' }}</td>
                <td style="font-weight:600">{{ v.pratoNome }}</td>
                <td>{{ v.quantidade }}</td>
                <td>
                  <span class="tag" [class.mensalista]="v.tipo === 'mensalista'">
                    {{ v.tipo === 'mensalista' ? 'Mensalista' : 'Avulso' }}
                  </span>
                </td>
                <td class="mono" style="font-weight:600; color:var(--brick-dark)">R$ {{ v.total.toFixed(2) }}</td>
              </tr>
            }
          </tbody>
        </table>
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
      .chart {
        display: flex;
        align-items: flex-end;
        gap: 14px;
        height: 180px;
      }
      .bar-col {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        height: 100%;
      }
      .bar-value {
        font-size: 10px;
        color: var(--ink-soft);
        margin-bottom: 4px;
      }
      .bar {
        width: 100%;
        max-width: 34px;
        background: linear-gradient(180deg, var(--mustard), var(--brick));
        border-radius: 6px 6px 2px 2px;
        min-height: 4px;
      }
      .bar-label {
        margin-top: 8px;
        font-size: 10.5px;
        color: var(--ink-soft);
      }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 560px;
      }
      th {
        text-align: left;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--ink-soft);
        padding: 12px 14px;
        border-bottom: 1px solid var(--paper-line);
      }
      td {
        padding: 10px 14px;
        border-bottom: 1px solid var(--paper-line);
      }
      tr:last-child td {
        border-bottom: none;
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
    `,
  ],
})
export class VendasComponent {
  protected readonly appState = inject(AppStateService);

  vendasOrdenadas() {
    return [...this.appState.vendas()].sort((a, b) => b.data.getTime() - a.data.getTime());
  }

  totalGeral() {
    return this.appState.vendas().reduce((sum, v) => sum + v.total, 0);
  }

  totalItens() {
    return this.appState.vendas().reduce((sum, v) => sum + v.quantidade, 0);
  }

  ticketMedio() {
    const vendas = this.appState.vendas();
    if (vendas.length === 0) return 0;
    return this.totalGeral() / vendas.length;
  }

  byDay(): { date: string; label: string; total: number }[] {
    const map = new Map<string, number>();
    for (const v of this.appState.vendas()) {
      const key = v.data.toISOString().slice(0, 10);
      map.set(key, (map.get(key) ?? 0) + v.total);
    }
    return [...map.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, total]) => ({
        date,
        total,
        label: new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      }));
  }

  barHeight(value: number): number {
    const max = Math.max(...this.byDay().map((d) => d.total), 1);
    return Math.max((value / max) * 100, 3);
  }
}
