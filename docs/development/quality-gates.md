# Quality Gates — Conselhos MT

Referência de qualidade e testes (SDD-00/00.04). Complementa o [AGENTS.md](../conselhos-sdd/AGENTS.md),
o [environments.md](../architecture/environments.md) e o [ADR-009 — Estratégia de testes](../architecture/adr/ADR-009.md).

## 1. Reproduzir localmente todas as validações da CI

A CI (`.github/workflows/ci.yml`) executa exatamente os comandos abaixo — todos rodam localmente:

```sh
npm ci                # instalação reproduzível (falha se lockfile divergente)
npm run lint          # ESLint (arquivos gerados ignorados)
npm run format:check  # Prettier sem alterar arquivos
npm run typecheck     # tsc --noEmit nas 3 workspaces (strict)
npm test              # testes estruturais + de qualidade (node --test)
npm run db:validate   # validação ESTÁTICA do schema Prisma (sem banco)
npm run verify:repo   # integridade Git: segredos, Docker, docs/ADRs, lockfile
```

Ou tudo de uma vez (não-destrutivo, nenhuma correção automática):

```sh
npm run check
```

Comandos de **correção** (separados; nunca rodam na CI):

```sh
npm run lint:fix   # aplica correções do ESLint
npm run format     # reescreve arquivos com Prettier (docs aprovados estão no .prettierignore)
```

Execução da CI: acima, `github.com/inaciomecena/ConselhosMT` (branch `main`, PRs e
`workflow_dispatch`). **Sem** Docker, **sem** implantação automática, **sem** segredos;
permissão mínima `contents: read`.

## 2. Gates por tipo de validação

| Gate                                                | Ferramenta                                   | Onde roda                   |
| --------------------------------------------------- | -------------------------------------------- | --------------------------- |
| Lint / padrões inseguros / limites de módulos       | ESLint 10 + typescript-eslint 8              | CI + local                  |
| Formatação                                          | Prettier 3                                   | CI + local                  |
| Tipos (strict)                                      | TypeScript (`tsc --noEmit`)                  | CI + local                  |
| Estrutura do monorepo, Node, docs, ADRs, sem Docker | `node --test test/`                          | CI + local                  |
| Segredos/lockfile/versionabilidade                  | `scripts/verify-repo.mjs`                    | CI + local                  |
| Schema Prisma (estático, sem banco)                 | `prisma validate` (`db:validate`)            | CI + local                  |
| Banco (exige serviço ativo)                         | `db:smoke`, `db:dml:check`, `migrate status` | local/dev — **não** em CI   |
| Migrations em banco vazio                           | `prisma migrate deploy` + `migrate status`   | implantação (SDD-13)        |
| Acessibilidade visual                               | axe-core + revisão manual                    | SDD-01 (gates do DESIGN.md) |
| Screenshots 375/768/1024/1440/1920px                | Playwright                                   | SDD-01                      |

`npm run check` executa: `lint` → `format:check` → `typecheck` → `test` →
`db:validate` → `verify:repo`. **Não destrutivo e não depende de banco ativo.**

## 3. Configurações a complementar quando os frameworks forem inicializados

| Marcos (roadmap)                                  | Configuração de lint/teste a adicionar                                                                                                           |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **SDD-00/00.06 — NestJS**                         | `eslint` com regras `@nestjs` (DTO/validation), testes Jest/Vitest de integração da API, guard de autorização por endpoint (ADR-005/009)         |
| **SDD-01/01.01 — Next.js + Tailwind + shadcn/ui** | plugin `next` (`next/core-web-vitals`), lint de CSS/Tailwind, testes de componentes de `packages/ui`, validação de build (`next build`)          |
| **SDD-01 (E2E)**                                  | `@playwright/test` + `axe-core`; config `playwright.config.ts`                                                                                   |
| **SDD-00/00.05 — Prisma**                         | ~~regra de imports do schema, migration check em banco vazio~~ — **concluído em 00.05**: `db:validate` no `check` + testes estruturais do schema |

Regra: **não desativar regras para fazer validação passar**; ajustes de configuração
exigem justificativa registrada no PR/PROGRESSO.md.

## 4. Roteiro de testes — como serão adicionados (§10 da autorização 00.04)

Nada disso é implementado antes de existir o consumidor (não há testes fictícios):

1. **Testes unitários de componentes** — `packages/ui` com Vitest + Testing Library,
   iniciados em **SDD-01/01.01** (um teste por componente criado: estados, foco, acessibilidade básica).
2. **Testes de integração da API** — `apps/api` com Jest/Vitest + banco efêmero
   (schema `conselhos_test`), iniciados em **SDD-00/00.06** (healthcheck + primeiro endpoint).
3. **Testes E2E com Playwright** — iniciados em **SDD-01** (fluxos críticos: portal público
   e login); ampliados em SDD-03/06/07 conforme fluxos surgirem. Navegadores só serão
   instalados quando houver app executável.
4. **Testes de acessibilidade (axe-core)** — integrados ao Playwright em **SDD-01**;
   gate do DESIGN.md (WCAG 2.2 AA, teclado, zoom 200%, reduced motion).
5. **Testes de isolamento entre conselhos** — suíte `cross-tenant` (ADR-005/009) a partir de
   **SDD-02/03** (quando existirem entidades de conselho): documentos, reuniões, membros,
   deliberações — usuário do conselho A × IDs do conselho B, payload com `council_id` trocado.
6. **Testes de regressão visual** — screenshots aprovados por humano (DESIGN.md),
   iniciados em **SDD-01** após aprovação das telas de referência.
7. **Validação de build do Next.js** — `next build` em CI a partir de **SDD-01**.
8. **Validação de build do NestJS** — `nest build`/`tsc` de produção em CI a partir de **SDD-00/00.06**.

## 5. Auditoria de dependências

```sh
npm audit            # relatório classificado
```

- **Proibido** `npm audit fix --force` automático (remove/altera dependências sem revisão).
- Vulnerabilidades são classificadas (crítica/alta/média/baixa) e decididas caso a caso;
  falsos positivos e riscos aceitos são documentados aqui ou em PROGRESSO.md.
- Resultado da auditoria de 2026-12-08 (00.04): ver PROGRESSO.md.

## 6. Uso seletivo de skills (não carregar todas)

| Finalidade                   | Skill                   | Quando                              |
| ---------------------------- | ----------------------- | ----------------------------------- |
| Direção visual e identidade  | `frontend-design`       | tarefas de UI (SDD-01+)             |
| Design system e experiência  | `ui-ux-pro-max`         | SDD-01/01.01                        |
| Composição visual            | `design-taste-frontend` | prototipagem de telas               |
| Qualidade dos componentes    | `ui-styling`            | implementação de componentes        |
| Auditoria e refinamento      | `impeccable`            | revisão de telas antes de aprovação |
| Usabilidade e acessibilidade | `web-design-guidelines` | revisão de UI/acessibilidade        |

**Nunca** carregar skills de frontend em tarefas exclusivamente de infraestrutura/CI.
