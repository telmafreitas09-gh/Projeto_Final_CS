import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../core/services/app-state.service';
import { ToastService } from '../../core/services/toast.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import type { Mensalista } from '../../core/models/models';

type FormState = Omit<Mensalista, 'id' | 'criadoEm' | 'totalGasto'>;

function emptyForm(): FormState {
  return {
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    taxaMensal: 19.9,
    status: 'ativo',
    registroStatus: 'confirmado',
  };
}

@Component({
  selector: 'app-mensalistas',
  standalone: true,
  imports: [FormsModule, ConfirmDialogComponent],
  template: `
    <div class="page">
      <div class="row between wrap gap-2">
        <div>
          <h1>Mensalistas</h1>
          <p class="muted" style="margin-top:4px">{{ appState.mensalistas().length }} cadastrados</p>
        </div>
        <button class="btn btn-primary" (click)="openNew()">+ Novo mensalista</button>
      </div>

      <div class="table-wrap card" style="margin-top:20px">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Contato</th>
              <th>Taxa</th>
              <th>Total gasto</th>
              <th>Status</th>
              <th style="width:120px"></th>
            </tr>
          </thead>
          <tbody>
            @for (m of appState.mensalistas(); track m.id) {
              <tr>
                <td>
                  <p style="font-weight:600; font-size:13.5px">{{ m.nome }}</p>
                  <p class="muted" style="font-size:11px">{{ m.cpf }}</p>
                </td>
                <td>
                  <p style="font-size:12.5px">{{ m.email }}</p>
                  <p class="muted" style="font-size:11px">{{ m.telefone }}</p>
                </td>
                <td class="mono">R$ {{ m.taxaMensal.toFixed(2) }}</td>
                <td class="mono" style="font-weight:600; color:var(--brick-dark)">R$ {{ m.totalGasto.toFixed(2) }}</td>
                <td>
                  <button class="status-toggle" [class.off]="m.status === 'inativo'" (click)="toggleStatus(m)">
                    {{ m.status === 'ativo' ? 'Ativo' : 'Inativo' }}
                  </button>
                </td>
                <td>
                  <div class="row gap-1" style="justify-content:flex-end">
                    <button class="btn-ghost btn-sm" (click)="openEdit(m)">Editar</button>
                    <button class="btn-danger btn-sm" (click)="deleteTarget.set(m)">Excluir</button>
                  </div>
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
          <h2 style="margin-bottom:16px">{{ editingId() ? 'Editar mensalista' : 'Novo mensalista' }}</h2>
          <div class="field">
            <label>Nome</label>
            <input class="input" [(ngModel)]="form.nome" />
          </div>
          <div class="row gap-2" style="margin-top:12px">
            <div class="field" style="flex:1">
              <label>CPF</label>
              <input class="input" [(ngModel)]="form.cpf" />
            </div>
            <div class="field" style="flex:1">
              <label>Telefone</label>
              <input class="input" [(ngModel)]="form.telefone" />
            </div>
          </div>
          <div class="field" style="margin-top:12px">
            <label>E-mail</label>
            <input class="input" type="email" [(ngModel)]="form.email" />
          </div>
          <div class="field" style="margin-top:12px">
            <label>Taxa mensal (R$)</label>
            <input class="input" type="number" min="0" step="0.5" [(ngModel)]="form.taxaMensal" />
          </div>
          <div class="row gap-2" style="margin-top:22px; justify-content:flex-end">
            <button class="btn btn-outline" (click)="formOpen.set(false)">Cancelar</button>
            <button class="btn btn-primary" (click)="save()">Salvar</button>
          </div>
        </div>
      </div>
    }

    <app-confirm-dialog
      [open]="deleteTarget() !== null"
      title="Excluir mensalista"
      [description]="'Remover ' + (deleteTarget()?.nome ?? '') + ' da lista de mensalistas?'"
      (cancel)="deleteTarget.set(null)"
      (confirm)="confirmDelete()"
    />
  `,
  styles: [
    `
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        min-width: 680px;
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
      .status-toggle {
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--sage-tint);
        color: var(--sage-dark);
        border: none;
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
        max-width: 420px;
        padding: 24px;
      }
    `,
  ],
})
export class MensalistasComponent {
  protected readonly appState = inject(AppStateService);
  private readonly toast = inject(ToastService);

  protected readonly formOpen = signal(false);
  protected readonly editingId = signal<string | null>(null);
  protected readonly deleteTarget = signal<Mensalista | null>(null);
  protected form: FormState = emptyForm();

  toggleStatus(m: Mensalista) {
    this.appState.updateMensalista({ ...m, status: m.status === 'ativo' ? 'inativo' : 'ativo' });
  }

  openNew() {
    this.editingId.set(null);
    this.form = emptyForm();
    this.formOpen.set(true);
  }

  openEdit(m: Mensalista) {
    this.editingId.set(m.id);
    const { id, criadoEm, totalGasto, ...rest } = m;
    this.form = { ...rest };
    this.formOpen.set(true);
  }

  save() {
    if (!this.form.nome.trim() || !this.form.email.trim()) {
      this.toast.error('Preencha ao menos nome e e-mail.');
      return;
    }
    const id = this.editingId();
    if (id) {
      const current = this.appState.mensalistas().find((m) => m.id === id);
      if (!current) return;
      this.appState.updateMensalista({ ...current, ...this.form });
      this.toast.success('Mensalista atualizado.');
    } else {
      this.appState.addMensalista({ ...this.form, totalGasto: 0 } as Omit<Mensalista, 'id' | 'criadoEm'>);
      this.toast.success('Mensalista adicionado.');
    }
    this.formOpen.set(false);
  }

  confirmDelete() {
    const target = this.deleteTarget();
    if (!target) return;
    this.appState.deleteMensalista(target.id);
    this.deleteTarget.set(null);
    this.toast.success('Mensalista excluído.');
  }
}
