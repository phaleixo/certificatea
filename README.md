# CertificaTEA

Plataforma institucional da CertificaTEA, uma experiência web para apresentar a
certificação de ambientes de trabalho neuroinclusivos. O site reúne informações
sobre a certificação, critérios, metodologia, etapas de avaliação e empresas.

## Requisitos

- Visual Studio Code com a extensão **Dev Containers**.
- Docker Desktop ou Podman.
- O container do projeto usa a imagem
  `mcr.microsoft.com/devcontainers/typescript-node:5-26-trixie`.

## Começar a desenvolver com Dev Container

1. Abra a pasta do repositório no VS Code.
2. Abra a paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`) e execute
   **Dev Containers: Reopen in Container**.
3. Quando o container estiver pronto, abra um terminal integrado e instale as
   dependências:

   ```bash
   npm ci
   ```

   O `npm ci` instala as versões registradas em `package-lock.json`. Execute-o
   novamente se as dependências do projeto forem alteradas.
4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev -- --hostname 0.0.0.0
   ```

5. Abra a aba **Ports** do VS Code e acesse a porta `3000` encaminhada. O Next.js
   também pode apresentar uma notificação para abrir essa porta no navegador.

Para encerrar o servidor, use `Ctrl+C` no terminal em que `npm run dev` está
executando.


## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Next.js. |
| `npm run lint` | Executa o ESLint no projeto. |
| `npm run build` | Compila a aplicação e verifica os tipos TypeScript. |
| `npm start` | Inicia a aplicação já compilada localmente. |

Durante o desenvolvimento, use `npm run dev`; as alterações em páginas e
componentes são atualizadas pelo Next.js.

## Engenharia da aplicação

### Tecnologias

- **Next.js 16** com App Router e componentes React.
- **React 19** e **TypeScript** em modo estrito.
- **Tailwind CSS 4** para estilos utilitários, com tokens e estilos globais em
  `app/globals.css`.
- Componentes de interface inspirados no **shadcn/ui**, usando Base UI para
  botões e componentes locais reutilizáveis.
- **Lucide React** para ícones.

### Organização do código

```text
app/
  page.tsx                 Página inicial
  layout.tsx               Layout raiz, fontes e metadados
  globals.css              Estilos globais e tema Tailwind
  */page.tsx               Páginas institucionais e da certificação
components/
  Header/                  Cabeçalho e navegação
  Hero/                    Apresentação principal da página inicial
  Criteria/                Critérios resumidos da certificação
  Certification/           Selo e níveis de certificação
  Process/                 Etapas de avaliação
  Results/                 Indicadores e depoimentos
  Footer/                  Chamada final e links institucionais
  ContentPage/             Estrutura compartilhada das páginas internas
  ui/                      Primitivos reutilizáveis de interface
lib/
  utils.ts                 Utilitários compartilhados
```

O roteamento usa o App Router: cada diretório dentro de `app/` que contém um
`page.tsx` define uma rota. A página inicial compõe as seções de marketing; as
páginas internas reutilizam essas seções e o componente `ContentPage` para
manter cabeçalho, introdução e rodapé consistentes.

O alias `@/` aponta para a raiz do projeto, conforme `tsconfig.json`. Os
componentes de cada seção ficam organizados por responsabilidade e podem ter
seu próprio `style.ts` para agrupar as classes Tailwind.

### Páginas disponíveis

| Rota | Conteúdo |
| --- | --- |
| `/` | Página inicial e visão geral da plataforma. |
| `/certificacao` | Selo, níveis e etapas da certificação. |
| `/criterios` | Dimensões consideradas na avaliação. |
| `/processo` | Etapas do diagnóstico e acompanhamento. |
| `/empresas` | Indicadores e depoimentos apresentados no site. |
| `/area-empresa` | Informações sobre o portal da empresa. |
| `/solicitar-avaliacao` | Orientações para iniciar uma avaliação. |
| `/sobre` | Apresentação e compromissos da CertificaTEA. |
| `/metodologia` | Princípios da metodologia de avaliação. |
| `/contato` | Orientação para iniciar o contato sobre uma avaliação. |

As páginas atuais são institucionais e focadas em conteúdo. Não há integração
com autenticação, envio de solicitações, API ou banco de dados; a área da empresa
informa que o portal está em preparação.

## Convenções de desenvolvimento

- Mantenha componentes visuais reutilizáveis em `components/`.
- Para componentes de UI compartilhados, prefira os componentes existentes em
  `components/ui/`.
- Use o alias `@/` nos imports internos.
- Antes de concluir alterações, execute:

  ```bash
  npm run lint
  npm run build
  ```
