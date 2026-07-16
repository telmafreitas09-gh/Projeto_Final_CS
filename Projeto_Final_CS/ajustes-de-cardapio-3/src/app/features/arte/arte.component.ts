import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppStateService } from '../../core/services/app-state.service';
import { MenuArtPreviewComponent } from '../../shared/menu-art-preview/menu-art-preview.component';

@Component({
  selector: 'app-arte',
  standalone: true,
  imports: [RouterLink, MenuArtPreviewComponent],
  template: `
    <div class="page">
      <div class="row between wrap gap-2" style="margin-bottom:8px">
        <div>
          <h1>Arte do cardápio</h1>
          <p class="muted" style="margin-top:4px">
            Gerada automaticamente a partir dos pratos marcados como "Cardápio do dia".
          </p>
        </div>
        <div class="row gap-2">
          <a routerLink="/pratos" class="btn btn-outline">Editar seleção</a>
          <button class="btn btn-primary" (click)="print()">Imprimir / salvar PDF</button>
        </div>
      </div>

      @if (pratosHoje().length === 0) {
        <div class="empty card">
          <p style="font-weight:600">Nenhum prato selecionado ainda.</p>
          <p class="muted" style="margin-top:6px; font-size:13px">
            Vá em <a routerLink="/pratos" style="color:var(--brick); font-weight:600">Pratos</a> e marque o
            checkbox "Cardápio do dia" nos pratos de hoje.
          </p>
        </div>
      } @else {
        <div id="art-print-area" style="display:flex; justify-content:center; padding:12px 0">
          <app-menu-art-preview [pratos]="pratosHoje()" [settings]="appState.settings()" />
        </div>
      }
    </div>
  `,
  styles: [
    `
      .empty {
        text-align: center;
        padding: 60px 24px;
      }
      @media print {
        app-sidebar,
        .page > .row {
          display: none !important;
        }
      }
    `,
  ],
})
export class ArteComponent {
  protected readonly appState = inject(AppStateService);

  pratosHoje() {
    return this.appState.pratosNoCardapioHoje();
  }

  print() {
    window.print();
  }
}
