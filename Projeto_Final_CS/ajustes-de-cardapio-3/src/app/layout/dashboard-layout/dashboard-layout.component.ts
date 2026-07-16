import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  template: `
    <div class="shell">
      <app-sidebar />
      <main class="content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [
    `
      .shell {
        display: flex;
        min-height: 100vh;
        background: var(--paper);
      }
      .content {
        flex: 1;
        min-width: 0;
      }
      @media (max-width: 1023px) {
        .shell {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class DashboardLayoutComponent {}
