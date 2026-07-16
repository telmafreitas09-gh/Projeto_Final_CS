import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppStateService } from '../../core/services/app-state.service';
import { ToastService } from '../../core/services/toast.service';
import { CategoryBadgeComponent, CATEGORIES } from '../../shared/category-badge/category-badge.component';
import { SafeImageComponent } from '../../shared/safe-image/safe-image.component';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import type { Category, Prato } from '../../core/models/models';

type FormState = Omit<Prato, 'id'>;

function emptyForm(): FormState {
  return {
    nome: '',
    descricao: '',
    preco: 0,
    categoria: 'proteina',
    imagem: '',
    acompanhamentos: [],
    disponivel: true,
  };
}

@Component({
  selector: 'app-pratos',
  standalone: true,
  imports: [FormsModule, RouterLink, CategoryBadgeComponent, SafeImageComponent, ConfirmDialogComponent],
  template: `
    <div class="page">
      <div class="row between wrap gap-2" style="margin-bottom:6px">
        <div>
          <h1>Pratos</h1>
          <p class="muted" style="margin-top:4px">
            Marque "Cardápio do dia" nos pratos de hoje — eles aparecem no cardápio e na arte gerada.
          </p>
        </div>
        <div class="row gap-2">
          @if (appState.cardapioDia().length > 0) {
            <button class="btn btn-outline" (click)="clearCardapioDia()">
              Desmarcar tudo ({{ appState.cardapioDia().length }})
            </button>
          }
          <a routerLink="/arte" class="btn btn-secondary">Gerar arte ({{ appState.cardapioDia().length }})</a>
          <button class="btn btn-primary" (click)="openNew()">+ Novo prato</button>
        </div>
      </div>

      <div class="filters">
        @for (opt of categoryFilters; track opt.value) {
          <button
            class="filter-chip"
            [class.on]="activeCategory() === opt.value"
            (click)="activeCategory.set(opt.value)"
          >
            {{ opt.label }}
          </button>
        }
      </div>

      <div class="table-wrap card">
        <table>
          <thead>
            <tr>
              <th style="width:40px"></th>
              <th style="width:52px">Hoje</th>
              <th>Prato</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Status</th>
              <th style="width:120px"></th>
            </tr>
          </thead>
          <tbody>
            @for (prato of filteredPratos(); track prato.id) {
              <tr>
                <td><div class="icon-cell"><app-safe-image [src]="prato.imagem" [alt]="prato.nome" /></div></td>
                <td>
                  <input
                    type="checkbox"
                    class="checkbox"
                    [checked]="isInCardapioDia(prato.id)"
                    (change)="appState.toggleCardapioDia(prato.id)"
                  />
                </td>
                <td>
                  <p style="font-weight:600; font-size:13.5px">{{ prato.nome }}</p>
                  <p class="muted" style="font-size:11.5px; margin-top:2px">{{ prato.descricao }}</p>
                </td>
                <td><app-category-badge [category]="prato.categoria" /></td>
                <td class="mono" style="font-weight:600">R$ {{ prato.preco.toFixed(2) }}</td>
                <td>
                  <button class="status-toggle" [class.off]="!prato.disponivel" (click)="toggleDisponivel(prato)">
                    {{ prato.disponivel ? 'Disponível' : 'Indisponível' }}
                  </button>
                </td>
                <td>
                  <div class="row gap-1" style="justify-content:flex-end">
                    <button class="btn-ghost btn-sm" (click)="openEdit(prato)">Editar</button>
                    <button class="btn-danger btn-sm" (click)="askDelete(prato)">Excluir</button>
                  </div>
                </td>
              </tr>
            }
            @empty {
              <tr>
                <td colspan="7" style="text-align:center; padding:32px; color:var(--ink-soft)">
                  Nenhum prato nessa categoria.
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>

    @if (formOpen()) {
      <div class="overlay" (click)="formOpen.set(false)">
        <div class="card modal" (click)="$event.stopPropagation()">
          <h2 style="margin-bottom:16px">{{ editingId() ? 'Editar prato' : 'Novo prato' }}</h2>

          <div class="field">
            <label>Nome</label>
            <input class="input" [(ngModel)]="form.nome" placeholder="Ex.: Frango Acebolado" />
          </div>
          <div class="field" style="margin-top:12px">
            <label>Descrição</label>
            <textarea class="input" [(ngModel)]="form.descricao" placeholder="O que tem nesse prato?"></textarea>
          </div>
          <div class="row gap-2" style="margin-top:12px">
            <div class="field" style="flex:1">
              <label>Preço (R$)</label>
              <input class="input" type="number" min="0" step="0.5" [(ngModel)]="form.preco" />
            </div>
            <div class="field" style="flex:1">
              <label>Categoria</label>
              <select class="input" [(ngModel)]="form.categoria">
                @for (c of categoryOptions; track c.value) {
                  <option [value]="c.value">{{ c.label }}</option>
                }
              </select>
            </div>
          </div>
          <div class="field" style="margin-top:12px">
            <label>URL da imagem</label>
            <input class="input" [(ngModel)]="form.imagem" placeholder="https://..." />
          </div>
          <div class="field" style="margin-top:12px">
            <label>Acompanhamentos (separados por vírgula)</label>
            <input class="input" [ngModel]="form.acompanhamentos.join(', ')" (ngModelChange)="setAcompanhamentos($event)" />
          </div>
          <label class="row gap-2" style="margin-top:14px; font-size:13px; cursor:pointer">
            <input type="checkbox" class="checkbox" [(ngModel)]="form.disponivel" />
            Disponível para venda
          </label>

          <div class="row gap-2" style="margin-top:22px; justify-content:flex-end">
            <button class="btn btn-outline" (click)="formOpen.set(false)">Cancelar</button>
            <button class="btn btn-primary" (click)="save()">Salvar</button>
          </div>
        </div>
      </div>
    }

    <app-confirm-dialog
      [open]="deleteTarget() !== null"
      title="Excluir prato"
      [description]="'Tem certeza que quer excluir ' + (deleteTarget()?.nome ?? '') + '? Essa ação não pode ser desfeita.'"
      (cancel)="deleteTarget.set(null)"
      (confirm)="confirmDelete()"
    />
  `,
  styles: [
    `
      .filters {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 18px 0;
      }
      .filter-chip {
        border: 1px solid var(--paper-line);
        background: var(--paper-card);
        border-radius: 999px;
        padding: 6px 14px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-soft);
      }
      .filter-chip.on {
        background: var(--pine);
        border-color: var(--pine);
        color: #fbf6ea;
      }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 720px;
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
        vertical-align: middle;
      }
      tr:last-child td {
        border-bottom: none;
      }
      .icon-cell {
        width: 32px;
        height: 32px;
        border-radius: var(--radius-sm);
        overflow: hidden;
      }
      .checkbox {
        width: 18px;
        height: 18px;
        accent-color: var(--brick);
      }
      .status-toggle {
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--sage-tint);
        color: var(--sage-dark);
        border: 1px solid transparent;
      }
      .status-toggle.off {
        background: var(--brick-tint);
        color: var(--brick-dark);
      }
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(36, 28, 20, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 150;
        padding: 20px;
      }
      .modal {
        width: 100%;
        max-width: 480px;
        max-height: 90vh;
        overflow-y: auto;
        padding: 24px;
      }
    `,
  ],
})
export class PratosComponent {
  protected readonly appState = inject(AppStateService);
  private readonly toast = inject(ToastService);

  protected readonly categoryOptions = CATEGORIES;
  protected readonly categoryFilters: { value: Category | 'todos'; label: string }[] = [
    { value: 'todos', label: 'Todos' },
    ...CATEGORIES,
  ];

  protected readonly activeCategory = signal<Category | 'todos'>('todos');
  protected readonly formOpen = signal(false);
  protected readonly editingId = signal<string | null>(null);
  protected readonly deleteTarget = signal<Prato | null>(null);
  protected form: FormState = emptyForm();

  filteredPratos() {
    const category = this.activeCategory();
    const list = this.appState.pratos();
    return category === 'todos' ? list : list.filter((p) => p.categoria === category);
  }

  isInCardapioDia(id: string) {
    return this.appState.cardapioDia().includes(id);
  }

  clearCardapioDia() {
    const ids = [...this.appState.cardapioDia()];
    if (ids.length === 0) {
      return;
    }
    for (const id of ids) {
      this.appState.toggleCardapioDia(id);
    }
    this.toast.success('Cardápio do dia limpo.');
  }

  toggleDisponivel(prato: Prato) {
    this.appState.updatePrato({ ...prato, disponivel: !prato.disponivel });
  }

  openNew() {
    this.editingId.set(null);
    this.form = emptyForm();
    this.formOpen.set(true);
  }

  openEdit(prato: Prato) {
    this.editingId.set(prato.id);
    this.form = { ...prato, acompanhamentos: [...prato.acompanhamentos] };
    this.formOpen.set(true);
  }

  setAcompanhamentos(value: string) {
    this.form.acompanhamentos = value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  save() {
    if (!this.form.nome.trim() || !this.form.descricao.trim() || this.form.preco <= 0) {
      this.toast.error('Preencha nome, descrição e um preço válido.');
      return;
    }
    const id = this.editingId();
    if (id) {
      this.appState.updatePrato({ ...this.form, id });
      this.toast.success('Prato atualizado.');
    } else {
      this.appState.addPrato(this.form);
      this.toast.success('Prato adicionado.');
    }
    this.formOpen.set(false);
  }

  askDelete(prato: Prato) {
    this.deleteTarget.set(prato);
  }

  confirmDelete() {
    const target = this.deleteTarget();
    if (!target) return;
    this.appState.deletePrato(target.id);
    this.deleteTarget.set(null);
    this.toast.success('Prato excluído.');
  }
}
