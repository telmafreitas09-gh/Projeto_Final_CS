import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../core/services/app-state.service';
import { ToastService } from '../../core/services/toast.service';
import type { Settings } from '../../core/models/models';

@Component({
  selector: 'app-configuracoes',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page">
      <h1>Configurações</h1>
      <p class="muted" style="margin-top:4px">Dados do restaurante usados no cardápio e na arte gerada.</p>

      <div class="card" style="padding:24px; margin-top:20px; max-width:460px">
        <div class="field">
          <label>Nome do restaurante</label>
          <input class="input" [(ngModel)]="form.nome" />
        </div>
        <div class="field" style="margin-top:14px">
          <label>Endereço</label>
          <input class="input" [(ngModel)]="form.endereco" />
        </div>
        <div class="field" style="margin-top:14px">
          <label>Telefone</label>
          <input class="input" [(ngModel)]="form.telefone" />
        </div>
        <div class="field" style="margin-top:14px">
          <label>Cor de destaque</label>
          <div class="row gap-2">
            <input class="input" type="color" style="width:56px; padding:4px" [(ngModel)]="form.corDestaque" />
            <input class="input" [(ngModel)]="form.corDestaque" />
          </div>
        </div>
        <button class="btn btn-primary" style="margin-top:20px" (click)="save()">Salvar alterações</button>
      </div>
    </div>
  `,
})
export class ConfiguracoesComponent {
  private readonly appState = inject(AppStateService);
  private readonly toast = inject(ToastService);

  protected form: Settings = { ...this.appState.settings() };

  save() {
    this.appState.updateSettings({ ...this.form });
    this.toast.success('Configurações salvas.');
  }
}
