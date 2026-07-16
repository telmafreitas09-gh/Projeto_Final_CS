import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (open) {
      <div class="overlay" (click)="cancel.emit()">
        <div class="card dialog" (click)="$event.stopPropagation()">
          <h3>{{ title }}</h3>
          <p class="muted" style="margin-top:8px">{{ description }}</p>
          <div class="row gap-2" style="margin-top:20px; justify-content:flex-end">
            <button class="btn btn-outline" (click)="cancel.emit()">Cancelar</button>
            <button class="btn btn-danger" style="background:var(--danger); color:#fff" (click)="confirm.emit()">
              Confirmar
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(36, 28, 20, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 200;
        padding: 20px;
      }
      .dialog {
        width: 100%;
        max-width: 380px;
        padding: 24px;
      }
    `,
  ],
})
export class ConfirmDialogComponent {
  @Input() open = false;
  @Input() title = '';
  @Input() description = '';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
