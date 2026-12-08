# Progresso
SDD-00 em andamento (00.01–00.05 concluídas); demais SDDs pendentes.

| ID | Status | Evidência | Pendência |
|---|---|---|---|
| SDD-00 | Em andamento — 00.01–00.05 concluídas | `npm run check` → exit 0 após `npm ci` limpo (lint, format, typecheck, testes 16/16, `db:validate`, verify:repo); `npm audit` → 0 vulnerabilidades; migration aplicada em banco dedicado (dev e testes) | 00.06 — API/NestJS |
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

### 2026-12-08 — SDD-00 / 00.03 Ambientes (executado sem Docker — padrão SIGSEAF)
- **Divergência registrada (§15 da autorização):** o enunciado original de 00.03 pedia Docker Compose; o autorizador instruiu **"não quero que use docker na plataforma"** e alinhar à arquitetura do **SIGSEAF** (VM Windows). Substituído por: MySQL **nativo como serviço do sistema**, scripts `.bat`/`.sh` no padrão SIGSEAF, `nginx.exe` como reverse proxy na VM. `ADR-011` revisado com esta origem. Nenhuma outra decisão afetada (ADR-001/004 permanecem válidos).
- **Auditoria do SIGSEAF:** `dev.bat`/`devmac.sh`, `start_system.bat`/`stop_system.bat`, `run_backend.bat` (loop de restart), `nginx.conf` (estático + proxy `/api` → 127.0.0.1:3000), MySQL via `.env` (`DB_*`) com Sequelize/mysql2, portas 3000 (prod)/3001 (dev)/5173 (vite).
- **Arquivos criados:** `dev.bat`, `dev.sh`, `start_system.bat`, `start_system.sh`, `stop_system.bat`, `stop_system.sh`, `scripts/infra-status.mjs`, `.nvmrc`, `.env.example`, `.env` (local, ignorado), `docs/architecture/environments.md`.
- **Arquivos alterados:** `README.md` (pré-requisitos/ambiente local/comandos), `package.json` (engines `node>=20.9`/`npm>=10`; scripts: `infra:status` — **removidos** `infra:up/down/logs` que invocavam docker), `.gitignore` (`logs/`, `var/`), `.env.example` (banco nativo), `ADR-011` (revisão), `test/arquitetura.test.js` (novo teste: sem Docker + paridade de scripts; teste de `.env` ajustado para validar a propriedade real — *não versionável* via `git check-ignore` — em vez de proibir o arquivo local).
- **Arquivos removidos:** `docker-compose.yml` (criado na primeira versão de 00.03; commit `9556fe4` do autorizador o incluiu — a remoção está no working tree, sem commit).
- **Comandos e resultados (reais):**
  - `npm ci` → 4 pacotes, OK
  - `npm test` → 6 testes, 6 pass, 0 fail
  - `npm run typecheck` → OK (3 projetos)
  - `npm run infra:status` → `:3306 OK`; `:3001` em uso por processo externo (provável dev do SIGSEAF — troubleshooting documentado); `:3000` DOWN (Web ainda não existe)
  - `mysql -uroot` → MariaDB **13.0.2** local (serviço brew), charset `utf8mb4`
  - Criação de `conselhos_dev` (collation `utf8mb4_unicode_ci`) + usuário `conselhos_app` (senha gerada, não registrada em relatório)
  - Conexão com usuário da aplicação → `CURRENT_USER()=conselhos_app@localhost`, consultas OK
  - `@@character_set_server=utf8mb4`; `time_zone='+00:00'` por sessão OK (`UTC_TIMESTAMP()` validado; `tz_global=SYSTEM` — definir `time_zone='+00:00'` no `my.ini` da VM está documentado como pendência)
  - `brew services restart mariadb` → restart controlado OK; linha de dados descartável **persistiu** após reinício; tabela descartável removida
  - `git diff --check` → OK; `.env` confirmado como ignorado (`git check-ignore`); varredura de credenciais em arquivos rastreados → **nenhuma** correspondência
- **Limitações/bloqueios:** validação de **MySQL 8.4** (alvo da VM Windows) pendente — local foi MariaDB 13 (compatível); `nginx.exe` e scripts da VM só ganham consumo em SDD-01/01.02; validação de portas 3000/3001 da aplicação pendente (frameworks não instalados).
- **Marcos registrados (§9 da autorização):** Prisma → **00.05**; NestJS → **00.06**; ESLint → **00.04**; Next.js/Tailwind/shadcn → **SDD-01/01.01**; `nginx.conf` da VM → **SDD-01/01.02**.
- **Pendências abertas:** definir `time_zone='+00:00'` no MySQL da VM; instalar/validar MySQL 8.4 na VM; firewall da porta 3306; política de backup/restore (ADR-011).
- **Próxima microtarefa recomendada:** **SDD-00 / 00.04 — CI** (lint + pipelines; frameworks de lint entram aqui). Aguardando autorização.

### 2026-12-08 — SDD-00 / 00.04 CI e qualidade de código
- **Correções complementares da etapa anterior (§1):**
  - **Node (§1.1):** status LTS confirmado em fonte oficial (nodejs.org/about/previous-releases — v26 "Lithium" em LTS; v27 Alpha, excluída). Compatibilidade verificada nos `engines` publicados: Next 16 (`>=20.9`), NestJS 12 (`>=20`), Prisma 7 (`^22.18 || ^24.11 || >=26`), ESLint 10, Vitest 5. `engines` do projeto alinhado ao piso mais estrito (Prisma): `^22.18.0 || ^24.11.0 || >=26.0.0`; `.nvmrc=26`, docs e pipeline usam `.nvmrc`.
  - **MariaDB (§1.2):** restrição registrada no **ADR-004** (emenda): MySQL 8.4 é referência; MariaDB provisório em dev, sem funcionalidades exclusivas, migrations/queries críticas validadas no MySQL 8.4, diferenças de charset/collation/tipos/JSON/índices/datas consideradas; refletido em `environments.md`.
  - **Nginx/Next (§1.3):** **ADR-011** e `environments.md` corrigidos — `nginx.exe` é **reverse proxy do Next.js (SSR/SSG/ISR, aplicação Node — não site estático) e do NestJS**; implementação continua em SDD-01/01.02.
  - **Scripts (§1.4):** `dev|start_system|stop_system` (.bat/.sh) reescritos: portas lidas do `.env`; conflito de porta → **aborta sem tocar no processo externo**; identidade validada por **cwd (POSIX) / CommandLine+ExecutablePath (Windows)** antes de qualquer `kill`; MySQL nunca é encerrado; idempotentes; EOL preservado (`.gitattributes`: `.bat` CRLF, `.sh` LF); detecção de script `dev`/`start` ausente (em vez de logar erro).
- **Ferramentas (versões estáveis, verificadas no npm registry):** ESLint **10.16.0** + `@eslint/js` 10 + typescript-eslint **8.75.0** (peer `eslint ^10` ✓), Prettier **3.10.2**, `eslint-config-prettier` 10.2.0, `globals` 17.15.0. Sem plugins de framework (Next/NestJS entram em 01.01/00.06).
- **Arquivos criados:** `eslint.config.mjs` (flat config centralizada; ignores de gerados/builds; regras `no-restricted-imports` por módulo web/api/ui), `.prettierrc.json`, `.prettierignore` (docs aprovados `conselhos-sdd/` e `adr/` excluídos — sem reformatação), `.editorconfig`, `.github/workflows/ci.yml`, `docs/development/quality-gates.md`, `scripts/verify-repo.mjs`, `test/arquitetura.test.mjs` (renomeado de `.js` e convertido para ESM).
- **Arquivos alterados:** `package.json` (engines alinhado; scripts `lint`, `lint:fix`, `format`, `format:check`, `check`, `verify:repo`), `README.md` (tabela de comandos + CI), `docs/architecture/environments.md` (Node/MariaDB/nginx), `ADR-004` (emenda MariaDB), `ADR-011` (nginx/Next), `docs/conselhos-sdd/AGENTS.md` (diretrizes de agentes, §11), `PROGRESSO.md`, `dev.sh`/`start_system.sh`/`dev.bat`/`start_system.bat` (refinamento §1.4).
- **Removido:** `test/arquitetura.test.js` (substituído pela versão ESM `.mjs` — exigido pelo lint; nenhum teste desativado).
- **Pipeline (§7):** GitHub Actions `CI` em `push:main`, `pull_request:main`, `workflow_dispatch`; permissão mínima `contents: read`; 8 steps (checkout → setup-node via `.nvmrc` com cache npm → `npm ci` → lint → format:check → typecheck → test → verify:repo); **sem Docker, sem implantação, sem segredos**. YAML validado (Ruby Psych): 3 gatilhos, permissão correta.
- **Comandos e resultados (reais):**
  - `npm ci` → OK (103 pacotes)
  - `npm run lint` → exit 0 (5 erros `no-require-imports` resolvidos convertendo o teste para ESM — regra **não** desativada)
  - `npm run format` (correção, separada) e `npm run format:check` → "All matched files use Prettier code style!"
  - `npm run typecheck` → OK
  - `npm test` → **9/9 pass, 0 fail** (6 anteriores + 3 novos: scripts de qualidade, consistência de Node, specs/ADRs obrigatórios)
  - `npm run verify:repo` → OK (57 arquivos; sem segredos, sem Docker, docs/ADRs completos, lockfile v3 consistente)
  - `npm run check` (agregador não-destrutivo) → **exit 0**
  - `npm audit` → **0 vulnerabilidades** (nenhuma correção forçada executada)
  - `git diff --check` → OK; `git ls-files` → apenas `.env.example` (nenhum `.env`, chave ou token)
  - `bash -n` nos 3 `.sh` → OK; `.bat` com CRLF confirmado (`file`); YAML do `ci.yml` parseado com sucesso
  - **Scripts não-destrutivos:** `./dev.sh` detectou **conflito na :3001 (PID 51034 do SIGSEAF)** e abortou sem iniciar; `./stop_system.sh` **preservou** o PID externo (verificado `kill -0` → ativo) e não tocou no MySQL. Artefatos do teste removidos (`logs/web.out`, `apps/web/package-lock.json`).
- **Ajustes de teste (§9):** teste `.env` agora valida a propriedade real (não-versionável via `git check-ignore`); `verify-repo` considera arquivo em disco/não-ignorado (o `docker-compose.yml` removido mas ainda no índice não é flagado como presença). Nenhum teste desativado ou pulado.
- **Bloqueios/pendências:** GitHub Actions **não executado remotamente** (validados apenas configuração YAML + comandos locais que a CI roda); `.bat` validado sintaticamente apenas por inspeção/CRLF (macOS não executa `cmd.exe`) — execução real na VM Windows pendente; ESLint/Prettier de frameworks (Next/NestJS) pendentes de 01.01/00.06; `nginx.exe`/`nginx.conf` seguem em 01.02; MySQL 8.4 real na VM segue pendente (00.03).
- **Próxima microtarefa recomendada:** **SDD-00 / 00.05 — Prisma/banco** (migrations iniciais + `schema.prisma`; frameworks começam a entrar aqui). Aguardando autorização.

### 2026-12-08 — SDD-00 / 00.05 Prisma, schema inicial e migrations
- **Escopo:** fundação de persistência — Prisma ORM + MySQL + migrations versionadas. Sem negócio, sem auth, sem frontend, sem NestJS, sem Docker, sem destrutivos, sem commits, sem avançar para 00.06.
- **Versões (verificadas no npm registry):** `prisma`/`@prisma/client` **7.10.1** (estável — o `latest` aponta para `8.0.0-rc.42`, RC excluído; a linha 8.x não tem release estável); `@prisma/adapter-mariadb` 7.10.1 (**driver adapter obrigatório na v7**); `dotenv` 18.0.10; `tsx` 4.23.15 (runner dos scripts TS — o Node 26 não mapeia `.js`→`.ts` no type stripping); `@types/node` 26.6.11 **declarado na raiz** (era resquício transitivo no `node_modules`; `npm ci` expôs a ausência e foi corrigido). Engines do Prisma `^20.19 || ^22.12 || >=24` ✓ com Node 26 LTS; TypeScript 5.9.3 ✓ (≥5.4).
- **Correção de consistência (§14/`npm ci`):** o lockfile do HEAD registrava `prisma`, `@prisma/client`, `@prisma/adapter-mariadb` e `dotenv` em `apps/api`, mas o `apps/api/package.json` commitado **não os declarava** — qualquer `npm install`/`npm ci` reconciliava e podava tudo (causa raiz do primeiro `npm ci` desta etapa falhar o typecheck). Declarações restauradas em `apps/api/package.json` (dependencies + devDependencies) e lockfile regenerado; `npm ci` limpo → `check` exit 0.
- **Decisões de configuração (Prisma 7):** `"type": "module"` em `apps/api/package.json`; generator `prisma-client` com `output` obrigatório → `apps/api/src/generated/prisma` (**não versionado**: `.gitignore`, `.prettierignore`, ignore do ESLint e incluído no typecheck, que passa); `prisma.config.ts` (sem `url` no bloco `datasource`; `dotenv` da **raiz** do monorepo carregado explicitamente; `MIGRATE_DATABASE_URL ?? DATABASE_URL` + `SHADOW_DATABASE_URL`); `migrate dev` não roda `generate` automaticamente.
- **Separação de usuários/bancos (§5):** bancos `conselhos_dev`, `conselhos_test` (**independente do dev**), `conselhos_shadow` (dedicada); usuários `conselhos_app` (só DML em dev — `GRANT` reduzido de ALL para `SELECT,INSERT,UPDATE,DELETE,REFERENCES`), `conselhos_test_app` (DML em testes), `conselhos_migrate` (DDL **apenas** nos 3 bancos da plataforma). root nunca é usado pela aplicação. Senhas geradas (`openssl rand`) gravadas **só no `.env` local** — nunca em logs, docs ou relatórios. 14 bancos de outros sistemas no servidor **intactos** (contagem verificada); nenhuma config global alterada.
- **Conteúdo da 1ª migration (§6 — ambiguidade resolvida com o autorizador):** o SDD-00 não nomeia entidades iniciais; perguntei ao autorizador, que escolheu **tabela técnica global `config_plataforma`** (chave/valor de parâmetros da instalação — sem tenant, sem domínio de conselho/usuário/reunião). Probe de baseline vazio foi criado para validar o fluxo e **removido** antes da migration real.
- **Migration:** `20261208225557_0001_config_plataforma` — criada com `--create-only` (SQL revisado antes de aplicar: DDL padrão MySQL, `utf8mb4`/`utf8mb4_unicode_ci`, sem sintaxe exclusiva do MariaDB, sem DROP) e aplicada via `migrate dev` em `conselhos_dev` + `migrate deploy` em `conselhos_test` (**2ª execução: "No pending migrations to apply" — idempotente**). `_prisma_migrations` e tabela com collation `utf8mb4_unicode_ci`/InnoDB confirmadas via `information_schema`.
- **Convenções (§7/§8):** ID opaco `CHAR(36)` UUID v4; snake_case via `@@map`; `DATETIME(3)` em UTC; sem exclusão lógica sem justificativa; sem JSON; entidade global sem `conselho_id`. Convenções multi-tenant (ADR-005), institucionais (ADR-017) e de regras formalizadas em `docs/architecture/database.md` §5–7 **sem implementar**.
- **UTC sem tocar no servidor:** `timezone: "Z"` no pool → `SET time_zone='+00:00'` por conexão (compatível com MySQL 8.4); collation fixada explicitamente em `utf8mb4_unicode_ci` — descoberta de bug do driver: informar `charset` **sobrescreve** `collation` (fonte: `connection-options.js`) e o default `utf8mb4_uca1400_ai_ci` é **exclusivo do MariaDB**. `NOW() == UTC_TIMESTAMP()` verificado de ponta a ponta.
- **Guarda de identidade (`scripts/db-guard.mjs`):** senha mascarada em toda saída; bloqueia `NODE_ENV=production` (exit 1 ✓), alvo remoto em comando de dev (✓) e deploy remoto sem `DB_CONFIRM_DEPLOY=1` (✓); local → exit 0 (✓). `migrate reset`/`db push`/`--force` **não existem** em nenhum script npm (verificado por teste).
- **Arquivos criados:** `apps/api/prisma/schema.prisma` (generator+datasource+`ConfigPlataforma`), `apps/api/prisma.config.ts`, `apps/api/prisma/migrations/{migration_lock.toml,20261208225557_0001_config_plataforma/}`, `apps/api/src/env.ts`, `apps/api/src/database/{client,conexao,smoke,dml-check,index}.ts`, `scripts/db-guard.mjs`, `docs/architecture/database.md`, `docs/development/migrations.md`, `test/persistencia.test.mjs` (7 testes).
- **Arquivos alterados:** `apps/api/package.json` (`type: module`, dependências do Prisma restauradas, scripts `db:*`), `package.json` (scripts `db:*`, `db:smoke`, `db:dml:check`; `check` + `db:validate`; `@types/node`), `.env.example` (4 URLs documentadas, placeholders), `.gitignore`/`.prettierignore`/`eslint.config.mjs` (generated), `README.md`, `docs/architecture/environments.md`, `docs/development/quality-gates.md`, `docs/architecture/adr/ADR-004.md` (emenda de implementação Prisma 7), `scripts/verify-repo.mjs` (novos arquivos obrigatórios), `PROGRESSO.md`.
- **Comandos e resultados (reais, §14):**
  - `npm ci` (limpo, sem `node_modules`) → **exit 0** e `npm run check` → **exit 0** em seguida (reprodutibilidade confirmada após a correção de dependências)
  - `npm run db:validate` → schema válido (sem banco); `npm run db:generate` → `Generated Prisma Client (7.10.1)`
  - `npm run db:migrate:dev -- --create-only` → SQL gerado e revisado; `db:migrate:dev` → aplicada em `conselhos_dev`; `db:migrate:status` → `Database schema is up to date!` (dev **e** testes)
  - `db:migrate:deploy` em `conselhos_test` vazio → aplicada; **re-execução → "No pending migrations to apply"** (sem duplicação)
  - `npm run db:smoke` → exit 0 (dev **e** testes): usuário dedicado, `utf8mb4`/`utf8mb4_unicode_ci`, sessão `+00:00`, `NOW()==UTC_TIMESTAMP()`, round-trip acentuado, `SELECT 1`
  - `npm run db:dml:check` → INSERT/SELECT/UPDATE/DELETE via Prisma Client com UUID opaco e datas em UTC **sem resíduo** (dev e testes)
  - DDL negado para `conselhos_app` (verificado antes; `CREATE` → Access denied) e DML OK
  - `npm test` → **16/16 pass** (9 anteriores + 7 novos de persistência); `npm run lint`, `format:check`, `typecheck` → OK; `verify:repo` → 73 arquivos; `npm audit` → 0 vulnerabilidades; `git diff --check` → OK
- **Pendências/limitações:** validação em **MySQL 8.4** pendente (local é MariaDB 13.0.2 — registro **provisório**, §12/§14); GitHub Actions não executado remotamente (00.04); `.bat` só inspecionado (macOS); sombra/dev/testes criados localmente — `conselhos_homolog`/`conselhos_prod` ficam para SDD-13; nenhum commit realizado (§18: trabalho encerrado aguardando autorização).
- **Próxima microtarefa recomendada:** **SDD-00 / 00.06 — API/NestJS**. Aguardando autorização.
