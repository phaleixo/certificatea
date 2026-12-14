# CertificaTEA

Plataforma web institucional do **CertificaTEA**, projeto dedicado à inclusão de pessoas autistas no trabalho. O site apresenta a proposta do selo, os critérios e a metodologia de avaliação, o processo de acompanhamento das adaptações e a visão de perfis comparáveis de empresas na seleção, no cotidiano de trabalho e no desenvolvimento profissional.

## Visão geral

O conteúdo atual é informativo e institucional, estruturado para apresentar a proposta do CertificaTEA a organizações e profissionais:

- **Avaliação e selo**: apresenta as três etapas avaliadas (Seleção, Cotidiano e Carreira) e os critérios considerados no ambiente de trabalho.
- **Dados de contexto**: destaca indicadores do Mapa Autismo Brasil (MAB) sobre empregabilidade adulta e faixas etárias.
- **Acessibilidade na interface**: inclui link para ir direto ao conteúdo principal (`#main-content`), controles de tamanho de texto (`80%`, `100%`, `130%`) e modo de alto contraste aplicado via `document.body` (`data-high-contrast="true"`), além de aviso de cookies armazenado em `localStorage`.
- **Estado atual da plataforma**: não há autenticação, formulários de envio, API ou banco de dados; a área da empresa e os perfis públicos de organizações encontram-se em fase de planejamento.

## Requisitos

### Com Dev Container (recomendado)

- Visual Studio Code com a extensão **Dev Containers**.
- Docker Desktop ou Podman.
- O ambiente do repositório utiliza a imagem `mcr.microsoft.com/devcontainers/typescript-node:5-26-trixie` (configurada em `.devcontainer/devcontainer.json`).

### Execução local direta (alternativa)

- Node.js e `npm`.

## Como executar

### Usando Dev Container

1. Abra a pasta do repositório no VS Code.
2. Abra a paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`) e execute **Dev Containers: Reopen in Container**.
3. No terminal integrado, instale as dependências exatamente como registradas em `package-lock.json`:

   ```bash
   npm ci
   ```

4. Inicie o servidor de desenvolvimento expondo o host para encaminhamento de portas:

   ```bash
   npm run dev -- --hostname 0.0.0.0
   ```

5. Acesse a porta `3000` pela aba **Ports** do VS Code (ou pelo endereço local exibido no terminal).

### Sem Dev Container

```bash
npm ci
npm run dev
```

Acesse `http://localhost:3000` no navegador. Para encerrar o servidor, pressione `Ctrl+C`.

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Next.js (`next dev`). |
| `npm run lint` | Executa o ESLint com as regras do Next.js e TypeScript (`eslint`). |
| `npm run build` | Compila a aplicação para produção e valida a tipagem TypeScript (`next build`). |
| `npm start` | Inicia o servidor de produção a partir do build gerado (`next start`). |

## Arquitetura e tecnologias

### Stack principal

- **Next.js 16** (`16.4.6`) com App Router, `cacheComponents`, `partialPrefetching` e Turbopack (`next.config.ts`).
- **React 19** (`19.3.0`) e **TypeScript** em modo estrito (`tsconfig.json`).
- **Tailwind CSS 4** (`tailwindcss` e `@tailwindcss/turbopack`), com tema, tokens e regras de alto contraste em `app/globals.css`.
- **shadcn/ui** (`style: "base-vega"` em `components.json`) apoiado em **Base UI** (`@base-ui/react`) e `tw-animate-css`.
- **Lucide React** para ícones e `next/font/google` (`Inter`, `Geist`, `Geist_Mono`) em `app/layout.tsx`.

### Estrutura de diretórios

```text
app/
  layout.tsx               Layout raiz, fontes, metadados (pt-BR) e CookieNotice
  globals.css              Tokens Tailwind, estilos base e modo de alto contraste
  page.tsx                 Página inicial (ContentPage, Certification, MABInsights, Process)
  */page.tsx               Rotas institucionais e informativas
components/
  Header/                  Cabeçalho, navegação desktop/mobile e skip link
  AccessibilityTools/      Controles de tamanho de texto e alto contraste
  ContentPage/             Estrutura compartilhada para páginas internas e página inicial
  Hero/                    Seção de destaque usada na página /certificacao
  Criteria/                Critérios de avaliação (seleção, dia a dia, liderança, carreira)
  Certification/           Apresentação do selo e etapas avaliadas
  MABInsights/             Gráficos e dados do Mapa Autismo Brasil
  Process/                 Etapas do diagnóstico (levantamento, escuta, plano e verificação)
  Results/                 Estágios (Bronze, Prata, Ouro) e detalhes dos perfis de empresas
  Footer/                  Chamada para avaliação, compromisso de acessibilidade e links
  CookieNotice/            Aviso de consentimento de cookies salvo em localStorage
  ui/                      Componentes base reutilizáveis (button, card)
lib/
  utils.ts                 Utilitário `cn` para composição de classes
public/                    Ilustrações SVG, gráficos MAB, logo e imagem principal
```

Os componentes de seção ficam organizados por domínio em `components/` e frequentemente separam suas classes utilitárias em arquivos `style.ts`. O alias `@/` aponta para a raiz do projeto, conforme definido em `tsconfig.json`.

### Rotas disponíveis

| Rota | Conteúdo |
| --- | --- |
| `/` | Página inicial com apresentação do selo CertificaTEA, dados do MAB e etapas do processo. |
| `/certificacao` | Visão completa com `Hero`, critérios, selo, processo e perfis comparativos. |
| `/criterios` | Dimensões avaliadas na seleção, no cotidiano, na liderança e no desenvolvimento. |
| `/processo` | Fluxo colaborativo da avaliação: levantamento, escuta e análise, plano de ação e verificação. |
| `/empresas` | Proposta de perfis públicos das organizações e níveis/estágios (Bronze, Prata, Ouro). |
| `/area-empresa` | Informações sobre o portal da empresa (em preparação). |
| `/solicitar-avaliacao` | Passo a passo para conversar com a equipe e planejar uma avaliação. |
| `/sobre` | Propósito e compromissos do CertificaTEA (escuta, prática e evolução). |
| `/metodologia` | Princípios da avaliação baseada em evidências, acessibilidade ampla e experiência das equipes. |
| `/contato` | Orientação para iniciar contato sobre avaliação ou parcerias. |
| `/privacidade` | Política de Privacidade e informações de conformidade com a LGPD. |

## Convenções de desenvolvimento

- Mantenha componentes de interface genéricos em `components/ui/` e seções de domínio em `components/<Secao>/`.
- Use o alias `@/` para imports internos.
- Preserve o suporte a acessibilidade nos novos componentes (semântica HTML, `aria-label`, foco visível e compatibilidade com `body[data-high-contrast="true"]`).
- Antes de concluir qualquer alteração, valide o projeto com:

  ```bash
  npm run lint
  npm run build
  ```
