import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { HOME_BY_ROLE } from '../../core/data/routes-config';

const SECTIONS = [
  {
    title: '1. Introdução',
    content:
      'Esta Política de Privacidade descreve como o Cantinho do Sabor trata os dados pessoais dos usuários do sistema de cardápio digital, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).',
  },
  {
    title: '2. Dados que coletamos',
    content:
      'Podemos coletar e processar: nome, e-mail, CPF, telefone, endereço de entrega (quando informado), histórico de pedidos, preferências de uso e dados de sessão necessários ao funcionamento do sistema.',
  },
  {
    title: '3. Finalidade do tratamento',
    content:
      'Os dados são utilizados para autenticação, gestão de pedidos, controle de mensalistas, emissão de relatórios internos, melhoria da experiência do usuário e cumprimento de obrigações legais.',
  },
  {
    title: '4. Cookies e armazenamento local',
    content:
      'Utilizamos armazenamento local (localStorage) para manter sua sessão, seu carrinho e o seu consentimento de privacidade. Esses dados permanecem no seu dispositivo até serem removidos manualmente ou pela aplicação.',
  },
  {
    title: '5. Seus direitos',
    content:
      'Você pode solicitar acesso, correção, exclusão, portabilidade ou revogação do consentimento dos seus dados pessoais. Para exercer esses direitos, entre em contato com o restaurante pelos canais indicados abaixo.',
  },
  {
    title: '6. Contato do encarregado',
    content:
      'Para dúvidas sobre privacidade ou solicitações relacionadas à LGPD, entre em contato: admin@cantinho.com · Telefone: (31) 99999-0000 · Endereço: Rua das Flores, 123 — Belo Horizonte, MG.',
  },
];

@Component({
  selector: 'app-privacidade',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page" style="max-width:680px">
      <a [routerLink]="backHref" class="back">← {{ backLabel }}</a>
      <div class="row gap-2" style="margin-top:16px">
        <div class="shield">🛡</div>
        <div>
          <h1 style="font-size:24px">Política de Privacidade</h1>
          <p class="muted" style="font-size:12.5px; margin-top:2px">Lei Geral de Proteção de Dados — LGPD</p>
        </div>
      </div>

      <div class="sections">
        @for (section of sections; track section.title) {
          <div class="card section">
            <h3 style="font-size:14.5px">{{ section.title }}</h3>
            <p class="muted" style="margin-top:8px; font-size:13px; line-height:1.6">{{ section.content }}</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .back {
        font-size: 13px;
        font-weight: 600;
        color: var(--ink-soft);
        text-decoration: none;
      }
      .back:hover {
        color: var(--ink);
      }
      .shield {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        background: var(--sage-tint);
        color: var(--sage-dark);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        flex-shrink: 0;
      }
      .sections {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 24px;
      }
      .section {
        padding: 16px 18px;
      }
    `,
  ],
})
export class PrivacidadeComponent {
  private readonly auth = inject(AuthService);
  protected readonly sections = SECTIONS;

  get backHref() {
    const user = this.auth.user();
    return user ? HOME_BY_ROLE[user.role] : '/login';
  }

  get backLabel() {
    return this.auth.user() ? 'Voltar ao sistema' : 'Voltar';
  }
}
