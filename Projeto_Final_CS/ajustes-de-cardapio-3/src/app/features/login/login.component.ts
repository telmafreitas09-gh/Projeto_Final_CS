import { Component, inject, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService, ADMIN_CREDENTIALS, MENSALISTA_DEMO_EMAIL, MENSALISTA_DEMO_PASSWORD } from '../../core/services/auth.service';
import { AppStateService } from '../../core/services/app-state.service';
import { ToastService } from '../../core/services/toast.service';
import { ThemeService } from '../../core/services/theme.service';
import { HOME_BY_ROLE } from '../../core/data/routes-config';
import { NavIconComponent } from '../../shared/nav-icon/nav-icon.component';

type Mode = 'select' | 'guest' | 'mensalista' | 'mensalista-cadastro' | 'admin';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, NavIconComponent],
  template: `
    <div class="screen">
      <div
        class="hero"
        role="region"
        aria-label="Pratos em destaque"
        (mouseenter)="pause()"
        (mouseleave)="resume()"
      >
        <div class="carousel-track">
          @for (slide of slides; track slide.img; let i = $index) {
            <div class="slide" [class.active]="i === current()" [attr.aria-hidden]="i !== current()">
              <img [src]="slide.img" [alt]="slide.title" loading="lazy" />
              <div class="slide-overlay"></div>
            </div>
          }
        </div>

        <div class="hero-content">
          <div class="hero-brand">
            <span class="stamp" style="--stamp-color:#fbf6ea">Prato feito · toda semana</span>
            <h1>Cantinho<br />do Sabor</h1>
            <p>
              Monte o cardápio do dia, gere a arte de divulgação e receba pedidos — tudo em um só lugar.
            </p>
          </div>

          <div class="hero-bottom">
            <div class="slide-caption">
              <span class="slide-eyebrow">{{ slides[current()].eyebrow }}</span>
              <p class="slide-title">{{ slides[current()].title }}</p>
            </div>

            <div class="carousel-dots">
              @for (slide of slides; track slide.img; let i = $index) {
                <button
                  type="button"
                  class="dot"
                  [class.active]="i === current()"
                  [attr.aria-label]="'Ir para o prato ' + (i + 1)"
                  (click)="goTo(i)"
                ></button>
              }
            </div>
          </div>
        </div>

        <button type="button" class="carousel-arrow prev" aria-label="Prato anterior" (click)="prev()">‹</button>
        <button type="button" class="carousel-arrow next" aria-label="Próximo prato" (click)="next()">›</button>
      </div>

      <div class="panel">
        <button
          class="theme-toggle panel-theme"
          (click)="theme.toggle()"
          [attr.aria-label]="theme.theme() === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'"
          title="Alternar tema"
        >
          <app-nav-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" />
        </button>
        <div class="panel-inner">
          @switch (mode()) {
            @case ('select') {
              <h2>Entrar</h2>
              <p class="muted" style="margin-top:6px">Escolha como você quer acessar o sistema.</p>
              <div class="options">
                <button class="option" (click)="mode.set('guest')">
                  <span class="option-title">Sou cliente</span>
                  <span class="option-desc">Ver o cardápio do dia e fazer um pedido</span>
                </button>
                <button class="option" (click)="mode.set('mensalista')">
                  <span class="option-title">Sou mensalista</span>
                  <span class="option-desc">Acompanhar minhas despesas do mês</span>
                </button>
                <button class="option" (click)="mode.set('admin')">
                  <span class="option-title">Sou administrador</span>
                  <span class="option-desc">Gerenciar pratos, pedidos e vendas</span>
                </button>
              </div>
            }
            @case ('guest') {
              <button class="back" (click)="mode.set('select')">← Voltar</button>
              <h2>Acesso do cliente</h2>
              <p class="muted" style="margin-top:6px">Só precisamos do seu nome para começar.</p>
              <div class="field" style="margin-top:18px">
                <label for="guestName">Nome</label>
                <input id="guestName" class="input" [(ngModel)]="guestName" placeholder="Como podemos te chamar?" />
              </div>
              <label class="consent">
                <input type="checkbox" [(ngModel)]="acceptedPrivacy" />
                <span
                  >Li e aceito a
                  <a routerLink="/privacidade" style="color:var(--brick); font-weight:600">Política de Privacidade (LGPD)</a>.</span
                >
              </label>
              <button class="btn btn-primary" style="width:100%; margin-top:16px" (click)="submitGuest()">
                Ver cardápio
              </button>
            }
            @case ('mensalista') {
              <button class="back" (click)="mode.set('select')">← Voltar</button>
              <h2>Acesso do mensalista</h2>
              <p class="muted" style="margin-top:6px">Entre com o e-mail cadastrado no plano mensal.</p>
              <div class="field" style="margin-top:18px">
                <label for="mEmail">E-mail</label>
                <input id="mEmail" class="input" [(ngModel)]="email" placeholder="voce@email.com" />
              </div>
              <div class="field" style="margin-top:12px">
                <label for="mSenha">Senha</label>
                <input id="mSenha" class="input" type="password" [(ngModel)]="senha" placeholder="••••••••" />
              </div>
              <label class="consent">
                <input type="checkbox" [(ngModel)]="acceptedPrivacy" />
                <span
                  >Li e aceito a
                  <a routerLink="/privacidade" style="color:var(--brick); font-weight:600">Política de Privacidade (LGPD)</a>.</span
                >
              </label>
              <button class="btn btn-primary" style="width:100%; margin-top:16px" (click)="submitMensalista()">
                Entrar
              </button>
              <p class="hint">Demo: {{ demoMensalistaEmail }} · senha {{ demoMensalistaPassword }}</p>
              <p class="signup-link">
                Ainda não tem cadastro?
                <button type="button" class="link-btn" (click)="openCadastroMensalista()">Cadastrar novo usuário</button>
              </p>
            }
            @case ('mensalista-cadastro') {
              <button class="back" (click)="mode.set('mensalista')">← Voltar</button>
              <h2>Cadastrar novo usuário</h2>
              <p class="muted" style="margin-top:6px">Crie seu acesso de mensalista para acompanhar suas despesas.</p>
              <div class="field" style="margin-top:18px">
                <label for="cadNome">Nome</label>
                <input id="cadNome" class="input" [(ngModel)]="cadNome" placeholder="Seu nome completo" />
              </div>
              <div class="row gap-2" style="margin-top:12px">
                <div class="field" style="flex:1">
                  <label for="cadCpf">CPF</label>
                  <input id="cadCpf" class="input" [(ngModel)]="cadCpf" placeholder="000.000.000-00" />
                </div>
                <div class="field" style="flex:1">
                  <label for="cadTelefone">Telefone</label>
                  <input id="cadTelefone" class="input" [(ngModel)]="cadTelefone" placeholder="(00) 00000-0000" />
                </div>
              </div>
              <div class="field" style="margin-top:12px">
                <label for="cadEmail">E-mail</label>
                <input id="cadEmail" class="input" type="email" [(ngModel)]="email" placeholder="voce@email.com" />
              </div>
              <div class="field" style="margin-top:12px">
                <label for="cadSenha">Senha</label>
                <input id="cadSenha" class="input" type="password" [(ngModel)]="senha" placeholder="••••••••" />
              </div>
              <div class="field" style="margin-top:12px">
                <label for="cadConfirmaSenha">Confirmar senha</label>
                <input
                  id="cadConfirmaSenha"
                  class="input"
                  type="password"
                  [(ngModel)]="cadConfirmaSenha"
                  placeholder="••••••••"
                />
              </div>
              <label class="consent">
                <input type="checkbox" [(ngModel)]="acceptedPrivacy" />
                <span
                  >Li e aceito a
                  <a routerLink="/privacidade" style="color:var(--brick); font-weight:600">Política de Privacidade (LGPD)</a>.</span
                >
              </label>
              <button class="btn btn-primary" style="width:100%; margin-top:16px" (click)="submitCadastroMensalista()">
                Cadastrar
              </button>
            }
            @case ('admin') {
              <button class="back" (click)="mode.set('select')">← Voltar</button>
              <h2>Acesso do administrador</h2>
              <p class="muted" style="margin-top:6px">Painel de gestão do restaurante.</p>
              <div class="field" style="margin-top:18px">
                <label for="aEmail">E-mail</label>
                <input id="aEmail" class="input" [(ngModel)]="email" placeholder="admin@cantinho.com" />
              </div>
              <div class="field" style="margin-top:12px">
                <label for="aSenha">Senha</label>
                <input id="aSenha" class="input" type="password" [(ngModel)]="senha" placeholder="••••••••" />
              </div>
              <button class="btn btn-primary" style="width:100%; margin-top:16px" (click)="submitAdmin()">
                Entrar
              </button>
              <p class="hint">Demo: {{ adminEmail }} · senha {{ adminPassword }}</p>
            }
          }
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .screen {
        min-height: 100vh;
        display: grid;
        grid-template-columns: 1.6fr 1fr;
      }

      /* ---------- hero = carrossel em tela cheia com texto sobreposto ---------- */
      .hero {
        position: relative;
        overflow: hidden;
        color: #fbf6ea;
        min-height: 100vh;
        background: var(--pine);
      }
      .carousel-track {
        position: absolute;
        inset: 0;
      }
      .slide {
        position: absolute;
        inset: 0;
        opacity: 0;
        transform: scale(1.06);
        transition: opacity 0.8s ease, transform 6s ease;
      }
      .slide.active {
        opacity: 1;
        transform: scale(1);
      }
      .slide img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .slide-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(20, 12, 8, 0.5) 0%, rgba(20, 12, 8, 0.25) 40%, rgba(20, 12, 8, 0.88) 100%);
      }

      /* texto sobreposto sobre a imagem */
      .hero-content {
        position: relative;
        z-index: 2;
        height: 100%;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 48px;
      }
      .hero-brand {
        max-width: 560px;
      }
      .hero h1 {
        font-size: 52px;
        line-height: 1.02;
        margin-top: 18px;
        color: #fff;
        text-shadow: 0 2px 14px rgba(0, 0, 0, 0.4);
      }
      .hero p {
        margin-top: 14px;
        color: rgba(251, 246, 234, 0.9);
        font-size: 15px;
        line-height: 1.6;
        max-width: 460px;
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.4);
      }
      .hero-bottom {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .slide-caption {
        max-width: 560px;
      }
      .slide-eyebrow {
        font-family: var(--font-mono);
        font-size: 11px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--mustard);
        font-weight: 600;
      }
      .slide-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 24px;
        color: #fff;
        margin-top: 4px;
        line-height: 1.2;
        text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
      }
      .carousel-arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 44px;
        height: 44px;
        border-radius: 999px;
        border: 1px solid rgba(251, 246, 234, 0.3);
        background: rgba(20, 12, 8, 0.4);
        color: #fff;
        font-size: 26px;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(4px);
        transition: background 0.15s, transform 0.15s;
        z-index: 3;
      }
      .carousel-arrow:hover {
        background: var(--brick);
        border-color: var(--brick);
      }
      .carousel-arrow.prev {
        left: 20px;
      }
      .carousel-arrow.next {
        right: 20px;
      }
      .carousel-dots {
        display: flex;
        gap: 8px;
      }
      .dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border-radius: 999px;
        border: none;
        background: rgba(251, 246, 234, 0.4);
        transition: width 0.2s, background 0.2s;
      }
      .dot.active {
        width: 26px;
        background: var(--mustard);
      }
      .panel {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 32px;
        background: var(--paper);
        position: relative;
      }
      .panel-theme {
        position: absolute;
        top: 20px;
        right: 20px;
      }
      .panel-inner {
        width: 100%;
        max-width: 360px;
      }
      .options {
        margin-top: 22px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .option {
        text-align: left;
        background: var(--paper-card);
        border: 1px solid var(--paper-line);
        border-radius: var(--radius-md);
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 3px;
        transition: border-color 0.15s, transform 0.1s;
      }
      .option:hover {
        border-color: var(--brick);
        transform: translateY(-1px);
      }
      .option-title {
        font-weight: 600;
        font-size: 14.5px;
      }
      .option-desc {
        font-size: 12.5px;
        color: var(--ink-soft);
      }
      .back {
        background: none;
        border: none;
        color: var(--ink-soft);
        font-size: 13px;
        font-weight: 600;
        padding: 0;
        margin-bottom: 14px;
      }
      .back:hover {
        color: var(--ink);
      }
      .consent {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin-top: 14px;
        font-size: 12px;
        color: var(--ink-soft);
        cursor: pointer;
      }
      .consent input {
        margin-top: 2px;
      }
      .hint {
        margin-top: 14px;
        font-size: 11.5px;
        color: var(--ink-soft);
        font-family: var(--font-mono);
        text-align: center;
      }
      .signup-link {
        margin-top: 14px;
        font-size: 12.5px;
        color: var(--ink-soft);
        text-align: center;
      }
      .link-btn {
        background: none;
        border: none;
        padding: 0;
        color: var(--brick);
        font-weight: 600;
        font-size: 12.5px;
        cursor: pointer;
      }
      @media (max-width: 860px) {
        .screen {
          grid-template-columns: 1fr;
        }
        .hero {
          min-height: 60vh;
        }
        .hero-content {
          min-height: 60vh;
          padding: 32px 24px;
        }
        .hero h1 {
          font-size: 36px;
        }
        .slide-title {
          font-size: 20px;
        }
      }
    `,
  ],
})
export class LoginComponent implements OnDestroy {
  private readonly auth = inject(AuthService);
  private readonly appState = inject(AppStateService);
  private readonly toast = inject(ToastService);
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly slides = [
    { img: 'img-carrosel/frango-acebolado.png', eyebrow: 'Prato do dia', title: 'Frango acebolado com arroz e feijão' },
    { img: 'img-carrosel/tilapia-grelhada.png', eyebrow: 'Grelhados', title: 'Tilápia grelhada com legumes' },
    { img: 'img-carrosel/feijoada-completa.png', eyebrow: 'Caseiro', title: 'Feijoada completa com feijão preto' },
    { img: 'img-carrosel/hamburguer-artesanal.png', eyebrow: 'Lanches', title: 'Hambúrguer artesanal com fritas' },
  ];
  protected readonly current = signal(0);
  private timer: ReturnType<typeof setInterval> | null = null;

  protected readonly mode = signal<Mode>('select');
  protected guestName = '';
  protected email = '';
  protected senha = '';
  protected acceptedPrivacy = false;
  protected cadNome = '';
  protected cadCpf = '';
  protected cadTelefone = '';
  protected cadConfirmaSenha = '';

  constructor() {
    this.startAutoplay();
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  private startAutoplay() {
    this.stopAutoplay();
    this.timer = setInterval(() => this.next(), 5000);
  }

  private stopAutoplay() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  protected next() {
    this.current.update((i) => (i + 1) % this.slides.length);
  }

  protected prev() {
    this.current.update((i) => (i - 1 + this.slides.length) % this.slides.length);
  }

  protected goTo(i: number) {
    this.current.set(i);
    this.startAutoplay();
  }

  protected pause() {
    this.stopAutoplay();
  }

  protected resume() {
    this.startAutoplay();
  }

  protected readonly demoMensalistaEmail = MENSALISTA_DEMO_EMAIL;
  protected readonly demoMensalistaPassword = MENSALISTA_DEMO_PASSWORD;
  protected readonly adminEmail = ADMIN_CREDENTIALS.email;
  protected readonly adminPassword = ADMIN_CREDENTIALS.password;

  private redirectAfterLogin(role: 'guest' | 'mensalista' | 'admin') {
    const redirect = this.route.snapshot.queryParamMap.get('redirect');
    this.router.navigateByUrl(redirect || HOME_BY_ROLE[role]);
  }

  submitGuest() {
    if (!this.guestName.trim()) {
      this.toast.error('Informe seu nome para continuar.');
      return;
    }
    if (!this.acceptedPrivacy) {
      this.toast.error('Você precisa aceitar a Política de Privacidade para continuar.');
      return;
    }
    this.auth.loginGuest();
    this.toast.success(`Bem-vindo, ${this.guestName}!`);
    this.redirectAfterLogin('guest');
  }

  submitMensalista() {
    if (!this.email.trim() || !this.senha.trim()) {
      this.toast.error('Informe e-mail e senha.');
      return;
    }
    if (!this.acceptedPrivacy) {
      this.toast.error('Você precisa aceitar a Política de Privacidade para continuar.');
      return;
    }
    const ok = this.auth.loginMensalista(this.email, this.senha, this.appState.mensalistas());
    if (!ok) {
      this.toast.error('E-mail ou senha inválidos.');
      return;
    }
    this.toast.success('Bem-vindo de volta!');
    this.redirectAfterLogin('mensalista');
  }

  openCadastroMensalista() {
    this.cadNome = '';
    this.cadCpf = '';
    this.cadTelefone = '';
    this.email = '';
    this.senha = '';
    this.cadConfirmaSenha = '';
    this.acceptedPrivacy = false;
    this.mode.set('mensalista-cadastro');
  }

  submitCadastroMensalista() {
    if (
      !this.cadNome.trim() ||
      !this.cadCpf.trim() ||
      !this.cadTelefone.trim() ||
      !this.email.trim() ||
      !this.senha.trim()
    ) {
      this.toast.error('Preencha todos os campos para se cadastrar.');
      return;
    }
    if (this.senha !== this.cadConfirmaSenha) {
      this.toast.error('As senhas não coincidem.');
      return;
    }
    if (!this.acceptedPrivacy) {
      this.toast.error('Você precisa aceitar a Política de Privacidade para continuar.');
      return;
    }
    const normalizedEmail = this.email.trim().toLowerCase();
    const emailEmUso =
      normalizedEmail === MENSALISTA_DEMO_EMAIL ||
      this.appState.mensalistas().some((m) => m.email.trim().toLowerCase() === normalizedEmail);
    if (emailEmUso) {
      this.toast.error('Já existe um cadastro com esse e-mail.');
      return;
    }

    this.appState.addMensalista({
      nome: this.cadNome.trim(),
      cpf: this.cadCpf.trim(),
      email: this.email.trim(),
      telefone: this.cadTelefone.trim(),
      senha: this.senha,
      taxaMensal: 19.9,
      status: 'ativo',
      registroStatus: 'pendente',
      totalGasto: 0,
    });
    this.toast.success('Cadastro enviado! Faça login com seu e-mail e senha.');
    this.senha = '';
    this.mode.set('mensalista');
  }

  submitAdmin() {
    if (!this.email.trim() || !this.senha.trim()) {
      this.toast.error('Informe e-mail e senha.');
      return;
    }
    const ok = this.auth.loginAdmin(this.email, this.senha);
    if (!ok) {
      this.toast.error('Credenciais de administrador inválidas.');
      return;
    }
    this.toast.success('Bem-vindo, administrador!');
    this.redirectAfterLogin('admin');
  }
}
