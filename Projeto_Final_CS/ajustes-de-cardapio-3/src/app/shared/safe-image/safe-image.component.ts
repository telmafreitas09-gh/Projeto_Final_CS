import { Component, Input, signal } from '@angular/core';

/**
 * Equivalente ao `components/safe-image.tsx` do projeto original:
 * mostra a imagem do prato e, se a URL falhar ao carregar, cai para
 * um placeholder em vez de quebrar o layout.
 *
 * (O original tinha, dentro do onError, uma chamada de telemetria de
 * debug para um servidor local — 127.0.0.1:7538/ingest/... — que era
 * claramente resíduo de sessão de desenvolvimento, não uma feature do
 * app; não foi portada aqui.)
 */
@Component({
  selector: 'app-safe-image',
  standalone: true,
  template: `
    @if (failed() || !src) {
      <div class="placeholder" [attr.aria-label]="alt">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>
    } @else {
      <img [src]="src" [alt]="alt" loading="lazy" (error)="failed.set(true)" />
    }
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--pine-tint);
        color: var(--ink-soft);
      }
    `,
  ],
})
export class SafeImageComponent {
  @Input({ required: true }) src!: string;
  @Input() alt = '';

  protected readonly failed = signal(false);
}
