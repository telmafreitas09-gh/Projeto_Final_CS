import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastService } from './core/services/toast.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <router-outlet />
    <div class="toast-stack">
      @for (toast of toast.toasts(); track toast.id) {
        <div class="toast" [class.success]="toast.kind === 'success'" [class.error]="toast.kind === 'error'">
          {{ toast.text }}
        </div>
      }
    </div>
  `,
})
export class AppComponent {
  protected readonly toast = inject(ToastService);
  // Inicializa o tema (aplica data-theme no <html> e persiste a escolha)
  private readonly theme = inject(ThemeService);
}
