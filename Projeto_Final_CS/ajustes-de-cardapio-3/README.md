# Cantinho do Sabor — Cardápio Digital (Angular)

Migração do projeto original (Next.js/React) para **Angular 20 + TypeScript**, seguindo a
proposta do Desafio Final de Programação Front-End (HTML, CSS, JavaScript/TypeScript,
Angular, boas práticas de rotas e LGPD).

## Como rodar

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

> Este ambiente não tem acesso à internet para gerar o projeto, então o `npm install`
> precisa ser rodado na sua máquina antes do primeiro `npm start`.

## Contas de teste

| Papel        | E-mail                  | Senha           |
|--------------|--------------------------|------------------|
| Administrador| `admin@cantinho.com`     | `admin123`       |
| Mensalista   | `mensalista@demo.com`    | `mensalista123`  |
| Cliente      | — (só pede o nome)       | —                |

## O que foi feito

### 1. Stack trocada para Angular
O projeto enviado estava em Next.js/React. Foi reconstruído do zero em **Angular 20**
com *standalone components*, `signals` para estado (em vez de Zustand) e o **novo
control-flow** do Angular (`@if`, `@for`, `@switch`) nos templates. A lógica de negócio
(carrinho, pedidos, mensalistas, vendas, cardápio do dia) foi toda portada.

### 2. Rotas realmente barradas (route guards)
No projeto original, o controle de acesso por papel (admin / mensalista / cliente) era
feito num `useEffect` que rodava **depois** da tela renderizar — dava para ver um flash
da página antes do redirecionamento. Aqui isso virou dois guards do Angular Router,
que rodam **antes** da rota carregar:

- `authGuard` (`src/app/core/guards/auth.guard.ts`) — barra todo o dashboard para quem
  não está logado.
- `roleGuard` (`src/app/core/guards/role.guard.ts`) — barra rotas fora da lista
  permitida para o papel do usuário (ex.: mensalista tentando abrir `/pratos`), usando
  a tabela `ALLOWED_ROUTES` em `src/app/core/data/routes-config.ts`.
- `guestOnlyGuard` — impede quem já está logado de ver a tela de login de novo.

### 3. Imagens — as mesmas do original, exceto a que estava errada
As fotos usam as **mesmas URLs do Unsplash** do projeto Next.js (`lib/mock-data.ts`),
com fallback de erro (`shared/safe-image`) equivalente ao `components/safe-image.tsx`
original.

Uma única exceção: a foto do **"Mousse de Maracujá"** no original era claramente de
mousse de chocolate. Só essa imagem foi trocada, por uma foto real de mousse de
maracujá (Wikimedia Commons, CC BY-SA). Nome e descrição desse item continuam
exatamente como no projeto original.

### 4. Cores e tipografia idênticas ao original
O projeto original usa tokens OKLCH (via shadcn/ui + Tailwind) e a fonte **Plus Jakarta
Sans** (com **DM Mono** para preços). Isso foi portado 1:1 em `src/styles.css`: mesmo
vermelho-tijolo como cor primária (`oklch(0.53 0.22 27)`), mesmo fundo quase-preto na
sidebar, mesmas cores fixas de categoria (proteína em vermelho, salada em verde, bebida
em azul etc., iguais ao `components/category-badge.tsx` original). Nenhuma paleta nova
foi inventada — só a estrutura de componentes mudou de React para Angular.

## Estrutura

```
src/app/
  core/            modelos, dados mock, serviços (auth, estado, toast), guards
  layout/          shell do dashboard + sidebar com nav por papel
  shared/          componentes reutilizáveis (ilustração de prato, badge, diálogo…)
  features/        uma pasta por tela (login, cardápio, pratos, arte, pedidos,
                    mensalistas, vendas, configurações, minhas despesas, privacidade)
```

## Ideia central do projeto

O gestor marca os pratos do dia com um checkbox em **Pratos** → eles entram
automaticamente no **Cardápio do Dia** (para clientes/mensalistas pedirem) e na
**Arte** (peça pronta para postar nas redes/imprimir).
