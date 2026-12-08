# Migrations — Conselhos MT

Procedimento de migrations com Prisma ORM 7 (SDD-00/00.05). Complementa o
[database.md](../architecture/database.md), o
[ADR-004](../architecture/adr/ADR-004.md) e os
[quality-gates.md](quality-gates.md).

## 1. Comandos e ambientes permitidos (§11)

| Comando                     | Finalidade                                              | Ambiente permitido                      | Destrutivo?             |
| --------------------------- | ------------------------------------------------------- | --------------------------------------- | ----------------------- |
| `npm run db:validate`       | Validação **estática** do schema (sem banco)            | qualquer um (inclusive CI)              | não                     |
| `npm run db:generate`       | Gera o Prisma Client em `apps/api/src/generated/`       | qualquer um                             | não                     |
| `npm run db:migrate:dev`    | Cria **e aplica** migration em desenvolvimento          | **apenas local** (guard)                | não (aditivo)           |
| `npm run db:migrate:deploy` | Aplica migrations **já criadas** (fluxo de implantação) | local; remoto com `DB_CONFIRM_DEPLOY=1` | não (aditivo)           |
| `npm run db:migrate:status` | Consulta o estado das migrations                        | qualquer um (somente leitura)           | não                     |
| `npm run db:studio`         | Interface de leitura/edição de dados                    | **apenas local** (guard)                | cuidado: permite edição |
| `npm run db:smoke`          | Diagnóstico de conexão (usuário, charset, UTC)          | qualquer um (somente leitura)           | não                     |
| `npm run db:dml:check`      | Round-trip INSERT/SELECT/UPDATE/DELETE sem resíduo      | dev/testes                              | não (limpa a si mesmo)  |

Todos rodam via `npm run -w @conselhos/api …`; a workspace define `cwd` para o
Prisma encontrar `apps/api/prisma.config.ts`.

**Não há script de reset.** `prisma migrate reset`, `prisma db push` e
`prisma db drop` **não** estão em nenhum script npm — por designo (§10).

### Guarda de identidade (`scripts/db-guard.mjs`)

Roda antes de `db:migrate:dev`, `db:migrate:deploy` e `db:studio`:

- imprime o banco de destino **sem senha** (`mysql://usuario:***@host:porta/banco`);
- usa a mesma precedência do `prisma.config.ts` (`MIGRATE_DATABASE_URL` → `DATABASE_URL`);
- bloqueia comando de desenvolvimento se `NODE_ENV=production` ou alvo remoto;
- bloqueia `deploy` para alvo remoto sem `DB_CONFIRM_DEPLOY=1`.

## 2. Estratégia de migrations (§10)

1. **Criação** — em desenvolvimento: `npm run db:migrate:dev -- --create-only --name <nome>`.
   O `--create-only` gera o SQL **sem aplicar**, para revisão.
2. **Revisão do SQL** — ler `apps/api/prisma/migrations/<pasta>/migration.sql`
   e confirmar: só DDL aditivo, sem `DROP`, sem dados de outros sistemas,
   charset/collation corretos, sem sintaxe exclusiva do MariaDB.
3. **Aplicação** — `npm run db:migrate:dev` (dev) ou `npm run db:migrate:deploy`
   (homologação/produção — **sem geração interativa**).
4. **Status** — `npm run db:migrate:status` → `Database schema is up to date!`.
5. **Divergência** — `migrate status` reporta migrations não aplicadas ou
   "drift"; resolver **nunca** com `db push` ou `reset`, e sim com nova
   migration aditiva ou procedimento formal de correção.
6. **Implantação** — commit das migrations; em homologação/prod:
   `git pull` → `npm ci` → `npm run db:generate` → `DB_CONFIRM_DEPLOY=1 npm run db:migrate:deploy`.
7. **Falhas** — a migration falhou no meio? Não apague dados. Verifique §7;
   em caso de DDL parcial, corrija com uma **nova** migration aditiva.
8. **Backup antes de mudanças relevantes** — `mysqldump` do banco alvo antes de
   qualquer migration não trivial em homologação/produção (§7).
9. **Recuperação** — restaurar o dump é a última instância e exige autorização;
   por padrão, avança com migration corretiva aditiva.
10. **Aditividade** — migrations são aditivas por padrão (ADR-004); destrutivas
    exigem plano de rollback registrado no PR/PROGRESSO.
11. **Dados existentes** — toda migration deve ser compatível com dados já
    presentes (backfill em etapa separada, coluna nullable + default, etc.).

### Proibições (§10)

- `prisma migrate reset` em bancos existentes.
- Comandos destrutivos sem autorização explícita.
- `prisma db push` como estratégia de implantação.
- Alterar migration já aplicada (editar `migration.sql` versionado).
- Apagar dados para corrigir divergência.
- Rodar migrations **automaticamente ao iniciar a aplicação**.
- Aplicar migrations em bancos de outros sistemas.
- Criar/dropar bancos ou alterar configuração global do servidor (afetaria o SIGSEAF).

## 3. Shadow database

- `SHADOW_DATABASE_URL` aponta para `conselhos_shadow` (dedicada).
- O Prisma **descarta as tabelas** dela a cada `migrate dev` — nunca aponte
  para um banco de produção ou de outro sistema.
- Necessária apenas para `migrate dev` (diff); `migrate deploy` não a usa.

## 4. Usuários e permissões

Ver [database.md §3](../architecture/database.md#3-usuários-e-permissões).

Resumo: aplicação usa `conselhos_app` (somente DML); migrations usam
`conselhos_migrate` (DDL apenas nos bancos `conselhos_*`); root é usado só na
criação inicial de bancos/usuários.

## 5. Diagnóstico de falhas

| Erro                                     | Causa provável                                            | Correção                                                                          |
| ---------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `Connection url is empty`                | `.env` não carregado/caminho errado em `prisma.config.ts` | conferir `loadEnv` e a URL relativa ao arquivo de config                          |
| `P1001` / `ECONNREFUSED`                 | serviço do banco parado                                   | iniciar o serviço do sistema (`net start MySQL84`, `brew services start mariadb`) |
| `Access denied ... for routine`/`denied` | usuário sem privilégio                                    | verificar grants (database.md §3)                                                 |
| `db-guard: BLOQUEADO`                    | alvo remoto/prod                                          | usar `db:migrate:deploy` + `DB_CONFIRM_DEPLOY=1`                                  |
| `migrate status` → drift                 | banco alterado fora do Prisma                             | nunca `db push`; criar migration de correção                                      |
| `Unknown collation`                      | collation inexistente no MySQL 8.4                        | usar `utf8mb4_unicode_ci` (database.md §8)                                        |
| Migração parcial                         | falha de conexão no meio                                  | revisar `migrate status`, corrigir com nova migration aditiva                     |

## 6. Homologação MySQL 8.4

O schema foi **aplicado e validado no MariaDB 13.0.2** (desenvolvimento
provisório). Antes da homologação (SDD-13):

1. reinstalar o mesmo `migration.sql` no MySQL 8.4 (`conselhos_homolog`);
2. revisar diferenças de JSON, índices, collation, constraints e datas;
3. reexecutar `db:smoke` e `db:dml:check` no MySQL 8.4;
4. registrar o resultado em PROGRESSO.md.

**Não declarar compatibilidade com MySQL 8.4 sem essa validação.**

## 7. Backup antes de mudanças relevantes

```sh
# local (exemplo — a senha NUNCA vai para o repositório)
mysqldump -u conselhos_migrate -p --single-transaction conselhos_homolog > backup_$(date +%Y%m%d).sql
```

- `--single-transaction` para tabelas InnoDB sem bloqueio.
- Guardar o dump fora do repositório (`var/` está no `.gitignore`).
- Restauração só com autorização (§10: é comandodestrutivo).

## 8. Windows Server (implantação futura)

1. MySQL 8.4 instalado como **serviço do Windows** (`net start MySQL84`).
2. Criar bancos e usuários conforme database.md §3 (via `mysql` CLI ou
   Workbench), com `utf8mb4`/`utf8mb4_unicode_ci`.
3. Copiar `.env.example` → `.env` e preencher `MIGRATE_DATABASE_URL`,
   `DATABASE_URL`, `SHADOW_DATABASE_URL` (shadow só é necessária em dev).
4. `npm ci` → `npm run db:generate` → `DB_CONFIRM_DEPLOY=1 npm run db:migrate:deploy`.
5. A aplicação roda com `conselhos_app` (DML) — nunca com o usuário de migrations.
6. Firewall: porta 3306 restrita a `127.0.0.1`.

## 9. Procedimento completo em máquina nova (§15)

1. **Preparar o banco** — instalar/iniciar MySQL 8.4 (serviço do sistema).
2. **Criar usuários e permissões** — `conselhos_dev/test/shadow` +
   `conselhos_app`, `conselhos_test_app`, `conselhos_migrate` (database.md §2–3).
3. **Variáveis de ambiente** — `cp .env.example .env` e preencher as 4 URLs.
4. **Instalar dependências** — `npm ci` (usa `.nvmrc` via `nvm use`).
5. **Gerar o client** — `npm run db:generate`.
6. **Validar o schema** — `npm run db:validate`.
7. **Aplicar migrations** — `npm run db:migrate:dev` (dev) ou `… deploy` (prod).
8. **Verificar a conexão** — `npm run db:smoke`.
9. **Consultar o status** — `npm run db:migrate:status`.
10. **Executar testes** — `npm run check`.
11. **Diagnosticar falhas** — §5 acima.
12. **Preparar implantação no Windows Server** — §8 acima.
