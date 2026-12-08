# Progresso
Todos os SDDs pendentes; nenhuma implementação executada.

| ID | Status | Evidência | Pendência |
|---|---|---|---|
| SDD-00 | Em andamento — 00.01 e 00.02 concluídas | `npm test` → 5/5; `npm run typecheck` → OK; 17 ADRs em `docs/architecture/adr/` (veja registros) | 00.03 — Ambientes |
| SDD-01 | Pendente | — | Depende de SDD-00 |
| SDD-02 | Pendente | — | — |
| SDD-03 | Pendente | — | — |
| SDD-04 | Pendente | — | — |
| SDD-05 | Pendente | — | — |
| SDD-06 | Pendente | — | — |
| SDD-07 | Pendente | — | — |
| SDD-08 | Pendente | — | — |
| SDD-09 | Pendente | — | — |
| SDD-10 | Pendente | — | — |
| SDD-11 | Pendente | — | — |
| SDD-12 | Pendente | — | — |
| SDD-13 | Pendente | — | — |

## Registros

### 2026-12-08 — SDD-00 / 00.01 Inicializar ou auditar repositório
- **Auditoria inicial:** repositório vazio (apenas `docs/conselhos-sdd/`, `.gitattributes`, commit `7e061db`). Caminho executado: **inicializar**.
- **Escopo:** monorepo base com workspaces `apps/web`, `apps/api`, `packages/ui`; sem frameworks de runtime (stack validada no ADR 00.02).
- **Arquivos criados:** `package.json`, `tsconfig.base.json`, `.gitignore`, `README.md`, `test/arquitetura.test.js`, `apps/web/{package.json,tsconfig.json,src/index.ts}`, `apps/api/{package.json,tsconfig.json,src/index.ts}`, `packages/ui/{package.json,tsconfig.json,src/index.ts}`.
- **Dependências:** `typescript` (devDependency única).
- **Comandos e resultados:**
  - `npm install` → 4 pacotes instalados, OK
  - `npm test` → 5 testes, 5 pass, 0 fail (workspaces, estrutura de diretórios, tsconfig strict, ausência de `.env`, documentação no README)
  - `npm run typecheck` → OK (3 projetos TypeScript)
- **Pendências:** lint/`npm run lint` e `npm run test:e2e` ainda não existem — previstos para 00.04 (CI); scripts de teste e2e dependem de framework (00.02/00.03).
- **Próxima microtarefa recomendada:** **SDD-00 / 00.02 — ADRs** (validar stack proposta no README de conselhos-sdd). Aguardando autorização.

### 2026-12-08 — SDD-00 / 00.02 ADRs
- **Escopo:** exclusivamente arquitetural e documental; nenhum framework instalado, nenhuma funcionalidade/tela/migration/auth/serviço externo criado; nenhum commit realizado.
- **Arquivos criados:** `docs/architecture/adr/README.md` (índice, convenções, política de versões, matriz de responsabilidades) + `ADR-001` … `ADR-017`:
  - 001 monorepo (npm workspaces) · 002 frontend (Next.js/React/TS, Tailwind, shadcn/ui, Lucide, TanStack Table, FullCalendar, RHF+Zod, Vitest/Playwright/axe) · 003 backend (NestJS monólito modular, Swagger) · 004 banco/ORM (MySQL+Prisma, IDs opacos, migrations aditivas) · 005 multi-tenant (banco compartilhado, isolamento lógico, escopo de sessão, wrappers, testes cross-tenant) · 006 auth/autorização (sessão opaca, RBAC por vínculo com permissões granulares, convites, revogação, admin global ≠ acesso irrestrito) · 007 documentos (StorageAdapter local/S3, URLs temporárias, hash, versionamento, quarentena) · 008 design system (`packages/ui`, tokens/estados/gates DESIGN.md, theming controlado) · 009 testes (Vitest/Jest/Playwright/axe + suíte cross-tenant) · 010 segurança/auditoria/LGPD (deny-by-default, EventoAuditoria, pendências jurídicas) · 011 ambientes/implantação (local/staging/prod, sem k8s, provedor pendente) · 012 cache/filas (interfaces plugáveis; Redis/BullMQ não obrigatórios) · 013 SEO/a11y/publicação (SSG/ISR, WCAG 2.2 AA, sem números fictícios) · 014 API (REST `/api/v1`, OpenAPI, depreciação) · 015 observabilidade (logs estruturados, healthcheck sem segredos, erros padronizados) · 016 agenda/reuniões (presencial/virtual/híbrida, link manual, sem API Google) · 017 regras institucionais parametrizáveis (nenhuma norma codificada; 9 pendências de validação listadas).
- **Cobertura da autorização:** §3 em ADR-005/006/009; §4 em ADR-002/008; §5 em ADR-006; §6 em ADR-007; §7 em ADR-016; §8 em ADR-017; §9 em ADR-001/003/011/012; §10 respeitado (escopo documental).
- **Divergências com as especificações originais:** nenhuma. A autorização complementa o README (Lucide, TanStack Table, FullCalendar, RHF/Zod, Playwright, axe) sem alterar contratos; stack idêntica à proposta (Next/NestJS/Prisma/MySQL/Tailwind/shadcn/S3; Redis+BullMQ apenas previstos).
- **Comandos e resultados:**
  - `npm test` → 5 testes, 5 pass, 0 fail
  - `npm run typecheck` → OK (3 projetos)
- **Pendências abertas:** provedor de implantação (ADR-011); validação institucional dos 9 itens do ADR-017; validação jurídica/LGPD (ADR-010); verificador de arquivos (quarentena, ADR-007); marca oficial do conselho para tokens (ADR-008).
- **Próxima microtarefa recomendada:** **SDD-00 / 00.03 — Ambientes** (Docker Compose/MySQL local, `.env.example`, variáveis). Aguardando autorização.
