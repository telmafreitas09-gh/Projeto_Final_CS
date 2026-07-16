import { Component, Input } from '@angular/core';
import type { Prato, Settings } from '../../core/models/models';
import { CategoryBadgeComponent } from '../category-badge/category-badge.component';
import { SafeImageComponent } from '../safe-image/safe-image.component';

@Component({
  selector: 'app-menu-art-preview',
  standalone: true,
  imports: [CategoryBadgeComponent, SafeImageComponent],
  template: `
    <div class="ticket" [class.compact]="compact">
      <div class="ticket-header">
        <div class="row gap-2">
          <div class="badge-circle">{{ initials }}</div>
          <div>
            <p class="eyebrow" style="color:rgba(251,246,234,.65)">Restaurante</p>
            <p style="font-weight:700; color:#fbf6ea">{{ settings.nome }}</p>
          </div>
        </div>
        <h3 style="color:#fbf6ea; font-size:22px; margin-top:14px">Cardápio do Dia</h3>
        <p style="color:rgba(251,246,234,.72); font-size:12px; margin-top:4px">
          {{ dateLabel }}
        </p>
      </div>

      <hr class="divider" style="margin:0" />

      <div class="ticket-body">
        @if (pratos.length === 0) {
          <p class="muted" style="text-align:center; padding:24px 0">Nenhum prato selecionado.</p>
        } @else {
          <div class="dish-grid">
            @for (prato of pratos; track prato.id) {
              <div class="dish-row">
                <div class="dish-icon"><app-safe-image [src]="prato.imagem" [alt]="prato.nome" /></div>
                <div style="min-width:0; flex:1">
                  <div class="row between gap-2">
                    <p style="font-weight:600; font-size:12.5px">{{ prato.nome }}</p>
                    <span class="mono" style="font-weight:700; color:var(--brick-dark); font-size:12.5px">
                      R$ {{ prato.preco.toFixed(2) }}
                    </span>
                  </div>
                  @if (!compact) {
                    <p class="muted" style="font-size:10.5px; margin-top:2px; line-height:1.4">
                      {{ prato.descricao }}
                    </p>
                  }
                  <div style="margin-top:4px"><app-category-badge [category]="prato.categoria" /></div>
                </div>
              </div>
            }
          </div>
        }
      </div>

      <div class="ticket-footer">
        <p style="font-size:11px; font-weight:600">
          Comida caseira feita com carinho · {{ pratos.length }} {{ pratos.length === 1 ? 'opção' : 'opções' }}
        </p>
        @if (settings.endereco) {
          <p class="muted" style="font-size:10px; margin-top:6px">{{ settings.endereco }}</p>
        }
        @if (settings.telefone) {
          <p class="muted" style="font-size:10px">{{ settings.telefone }}</p>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .ticket {
        width: 100%;
        max-width: 420px;
        background: var(--paper-card);
        border-radius: var(--radius-lg);
        overflow: hidden;
        box-shadow: var(--shadow-pop);
        display: flex;
        flex-direction: column;
      }
      .ticket-header {
        background: linear-gradient(135deg, var(--pine) 0%, var(--pine-2) 100%);
        padding: 20px 22px 22px;
      }
      .badge-circle {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #fbf6ea;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 13px;
        flex-shrink: 0;
      }
      .ticket-body {
        padding: 16px 18px;
        flex: 1;
      }
      .dish-grid {
        display: grid;
        gap: 10px;
      }
      .dish-row {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        border: 1px solid var(--paper-line);
        border-radius: var(--radius-sm);
        padding: 8px;
      }
      .dish-icon {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: var(--radius-sm);
        overflow: hidden;
      }
      .ticket-footer {
        border-top: 1px dashed var(--paper-line);
        padding: 12px 18px 16px;
      }
      .compact .ticket-body {
        padding: 10px 12px;
      }
      .compact .dish-row {
        padding: 5px;
      }
      .compact .dish-icon {
        width: 28px;
        height: 28px;
      }
    `,
  ],
})
export class MenuArtPreviewComponent {
  @Input({ required: true }) pratos: Prato[] = [];
  @Input({ required: true }) settings!: Settings;
  @Input() date: Date = new Date();
  @Input() compact = false;

  get initials(): string {
    return this.settings.nome
      .split(' ')
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  get dateLabel(): string {
    return this.date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
    });
  }
}
