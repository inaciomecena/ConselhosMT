# Banco de dados e modelagem — Conselhos MT

Referência de persistência (SDD-00/00.05). Complementa o
[ADR-004 — Banco de dados e ORM](../architecture/adr/ADR-004.md),
o [ADR-005 — Multi-tenant](../architecture/adr/ADR-005.md),
o [environments.md](../architecture/environments.md) e
o [migrations.md](../../development/migrations.md).

## 1. Stack e versões

| Item                     | Valor                                                       | Origem                                                                                                                 |
| ------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Banco de referência      | **MySQL 8.4 LTS**                                           | ADR-004; homologação obrigatória no MySQL 8.4                                                                          |
| Banco em desenvolvimento | **MariaDB 13.0.2** (máquina local) — _provisório_           | ADR-004 §Restrição MariaDB                                                                                             |
| ORM                      | **Prisma ORM 7.10.1** (estável)                             | npm registry: `latest` do pacote `prisma` aponta para `8.0.0-rc.42` (RC, excluído); a linha 8.x não tem versão estável |
| Driver adapter           | `@prisma/adapter-mariadb` 7.10.1                            | **Obrigatório na v7** (a partir da v7 o Prisma Client exige driver adapter para todos os bancos)                       |
| Configuração do CLI      | `apps/api/prisma.config.ts`                                 | Exigido pela v7 (substitui `url`/`directUrl`/`shadowDatabaseUrl` do bloco `datasource`)                                |
| TypeScript               | 5.9.3 (recomendado pela Prisma: ≥5.4)                       | `package.json`                                                                                                         |
| Node.js                  | 26 LTS (`.nvmrc`); `engines` `^22.18 \|\| ^24.11 \|\| >=26` | Requisito Prisma 7: `^20.19 \|\| ^22.12 \|\| >=24`                                                                     |

Compatibilidade macOS Apple Silicon e Windows Server: o Prisma 7 não usa engine
Rust no Client (client em TypeScript puro) e o CLI distribui binários por
plataforma — nenhuma dependência de Docker.

## 2. Bancos e separação de ambientes (§5)

| Banco               | Papel                             | Criado em            | O que vive nele                            |
| ------------------- | --------------------------------- | -------------------- | ------------------------------------------ |
| `conselhos_dev`     | Desenvolvimento                   | SDD-00/00.03         | Schema real em evolução                    |
| `conselhos_test`    | **Testes — independente do dev**  | SDD-00/00.05         | Schema igual ao dev; bancada de integração |
| `conselhos_shadow`  | Shadow database do Prisma Migrate | SDD-00/00.05         | Temporária, recriada pelo `migrate dev`    |
| `conselhos_homolog` | Homologação                       | implantação (SDD-13) | Cópia controlada do schema                 |
| `conselhos_prod`    | Produção                          | implantação (SDD-13) | Dados reais                                |

Regras:

- **Nunca** usar banco de outro sistema (ex.: `SEAF`, `proleite_*`) nem seus usuários.
- O banco de **testes é independente** do de desenvolvimento: rodar testes nunca
  altera dados de dev.
- A **shadow database é dedicada** (`SHADOW_DATABASE_URL`); nunca aponte para um
  banco existente de outro sistema — o Prisma **descarta as tabelas** dela.
- Alterações globais do servidor (ex.: `time_zone` global) são **proibidas**:
  afetariam o SIGSEAF e demais projetos na mesma máquina.

## 3. Usuários e permissões (§5)

| Usuário              | Bancos                                                      | Privilégios                                  | Uso                                                              |
| -------------------- | ----------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------- |
| `conselhos_app`      | `conselhos_dev.*`                                           | `SELECT, INSERT, UPDATE, DELETE, REFERENCES` | **Aplicação** (`DATABASE_URL`) — sem DDL, sem `GRANT`, sem admin |
| `conselhos_test_app` | `conselhos_test.*`                                          | idem acima                                   | **Aplicação em testes** (`TEST_DATABASE_URL`)                    |
| `conselhos_migrate`  | `conselhos_dev.*`, `conselhos_test.*`, `conselhos_shadow.*` | `ALL` nesses bancos (não global)             | **Prisma CLI / migrations** (`MIGRATE_DATABASE_URL`)             |
| `root`               | —                                                           | administrativo                               | Criação inicial de bancos/usuários **fora** da aplicação         |

- Nenhuma conexão da aplicação usa `root`.
- A aplicação em produção **não depende de privilégios administrativos** para
  operações normais (verificado em 00.05: `CREATE TABLE` negado para `conselhos_app`).
- O usuário de migrations tem DDL **apenas** nos bancos desta plataforma.
- A shadow database exige `ALL` no banco `conselhos_shadow` — por isso o usuário
  de migrations é dono dele.

## 4. Estrutura dos arquivos Prisma

```
apps/api/
├── prisma.config.ts            # configuração do CLI (v7) — lê .env da RAIZ
├── prisma/
│   ├── schema.prisma           # modelo
│   └── migrations/             # migrations VERSIONADAS (commitadas)
│       ├── migration_lock.toml # provider = "mysql"
│       └── <timestamp>_<nome>/migration.sql
└── src/
    ├── env.ts                  # carrega o .env da raiz do monorepo
    ├── generated/prisma/       # Prisma Client GERADO — NÃO versionado
    └── database/
        ├── client.ts           # adapter + PrismaClient (usuário da aplicação)
        ├── conexao.ts          # diagnóstico de conexão (consulta parametrizada)
        ├── dml-check.ts        # round-trip INSERT/SELECT/UPDATE/DELETE
        ├── smoke.ts            # relatório de conexão (charset/fuso/usuário)
        └── index.ts            # barrel
```

- O Prisma Client é acessível **exclusivamente pelo backend**; `apps/web` e
  `packages/ui` não podem importá-lo (regra `no-restricted-imports` no ESLint).
- `src/generated/` está no `.gitignore` e no `.prettierignore` (gerado nunca é
  versionado); migrations **são** versionadas.

## 5. Convenções de modelagem (§7)

Valem para **todos** os SDDs a partir do 00.05:

1. **Identificadores opacos** — `id String @id @default(uuid()) @db.Char(36)`.
   UUID v4 gerado **pela aplicação**; nunca autoincremento sequencial exposto.
2. **Nomenclatura** — modelo em PascalCase; tabela em `snake_case` via `@@map`;
   colunas em `snake_case`; sem abreviações ambíguas.
3. **Chaves primárias** — `CHAR(36)` opaco em toda tabela.
4. **Chaves estrangeiras** — declaradas no Prisma (`@relation`); FK sempre com
   índice correspondente; `ON DELETE` explícito (nunca implícito).
5. **Índices** — toda coluna de filtro frequente indexada; em entidades de
   domínio o índice é **composto e começa por `conselho_id`** (§8).
6. **Unicidade** — `@@unique` com escopo explícito; unicidade **contextual por
   conselho** quando aplicável (§8).
7. **Obrigatoriedade** — `String?`/`DateTime?` apenas quando o domínio permite
   ausência; nada de "nullable por preguiça".
8. **Datas** — `@db.DateTime(3)` (milissegundos); criação `@default(now())`,
   alteração `@updatedAt`; **sempre em UTC** (sessão fixada em `+00:00` pelo
   adapter — `client.ts`).
9. **Exclusão lógica** — `deleted_at DateTime? @map("deletado_em")` **somente
   quando justificado** (ex.: documentos com retenção legal). **Não** aplicar a
   todas as tabelas; **nunca** usar exclusão em cascata sobre atas,
   deliberações, documentos oficiais ou registros de auditoria.
10. **Integridade referencial** — habilitada (InnoDB, `relationMode = "default"`);
    proibido `relationMode = "prisma"` como atalho.
11. **Versionamento** — schema e migrations no Git; nenhuma alteração em
    migration já aplicada (ver [migrations.md](../../development/migrations.md)).
12. **Precisão numérica** — dinheiro/valores `Decimal` (`@db.Decimal(p, s)`),
    nunca `Float`.
13. **JSON** — proibido como substituto genérico da modelagem relacional; usar
    apenas quando o dado for realmente semiestruturado e não tiver consulta
    relacional prevista.
14. **UTC** — nenhum `TIMESTAMP`/`DATETIME` armazenado em fuso local.

## 6. Convenções multi-tenant (§8 — ADR-005)

Aplicam-se a **toda entidade de domínio vinculada a um conselho**, a partir do
SDD-03:

- `conselho_id CHAR(36)` obrigatório, FK para `Conselho.id` (opaco).
- `Conselho.slug` único e público — resolve contexto em URL, **nunca** autoriza.
- **Índices compostos iniciados por `conselho_id`** (ex. `@@index([conselho_id, criado_em])`).
- **Unicidade contextual**: `@@unique([conselho_id, chave])` em vez de unicidade global.
- **FK composta** quando a referência precisa impedir associação entre tenants
  (ex.: `@@unique([conselho_id, id])` + FK composta na tabela filha).
- Integridade referencial **dentro do mesmo tenant**; nada de cascata entre tenants.
- **Repositórios com escopo obrigatório**: o `PrismaClient` cru fica atrás da
  camada de repositório, cuja assinatura exige `conselho_id` — query sem escopo
  é erro de compilação, não de revisão.
- **Testes de isolamento** obrigatórios por SDD (usuário do conselho A × IDs do
  conselho B, `council_id` trocado no payload) — ADR-009.
- O **Prisma não é solução de segurança multi-tenant**: a autorização é feita em
  guards + repositório + testes (ADR-005/006).

Usuários são **globais**, com **vínculos independentes** por conselho (podem ter
mais de um simultâneo); encerrar um mandato **não** revoga automaticamente
outros vínculos legítimos do mesmo usuário.

## 7. Suporte às regras institucionais (§9 — ADR-017)

A modelagem futura deverá suportar, **sem fixar regras do CEDRS como padrão**:

- tipos de conselho (estadual, municipal, especial) e **mais de um conselho por
  município** (unicidade contextual, não global);
- representações governamentais e da sociedade civil; **titulares e suplentes**;
- **mandatos com vigência** (`inicio`, `fim`, `encerrado_em`) — vínculos
  independentes por usuário;
- **composição variável** por conselho;
- **regras regimentais versionadas** (vigência `de`/`até`), preservando a regra
  vigente **no momento de cada deliberação** (snapshot ou FK para a versão);
- **quórum e critérios de votação configuráveis** por conselho e por tipo de
  ato — nunca hardcoded;
- **histórico de alterações** (auditoria) sem exclusão lógica destrutiva.

Nada disso é implementado em 00.05 — apenas formalizado aqui como restrição de
modelagem para os SDDs 03/05/06/09/12.

## 8. Charset, collation e fuso

| Item                        | Valor                            | Como é garantido                                             |
| --------------------------- | -------------------------------- | ------------------------------------------------------------ |
| Charset do banco/tabela     | `utf8mb4`                        | `CREATE DATABASE ... CHARACTER SET utf8mb4` + DDL do Prisma  |
| Collation                   | `utf8mb4_unicode_ci`             | existente no **MySQL 8.4 e no MariaDB**                      |
| Charset/collation da sessão | `utf8mb4` / `utf8mb4_unicode_ci` | opção `collation` do adapter (`client.ts`)                   |
| Fuso da sessão              | `+00:00`                         | opção `timezone: "Z"` → `SET time_zone='+00:00'` por conexão |
| Relógio                     | `NOW() == UTC_TIMESTAMP()`       | verificado por `npm run db:smoke`                            |

Atenção (comportamento do driver `mariadb`): informar `charset` **sobrescreve**
`collation`; por isso define-se apenas `collation`. O default do driver em
algumas versões é `utf8mb4_uca1400_ai_ci` — **exclusivo do MariaDB**, inexistente
no MySQL 8.4; por isso a collation é fixada explicitamente.

O `time_zone` global do servidor **não é alterado** (máquina compartilhada com o
SIGSEAF). O UTC é garantido por sessão.

## 9. Segurança (§13)

- Nenhum segredo versionado: `.env` ignorado; apenas `.env.example` versionável
  (teste automatizado).
- Nenhuma URL de conexão completa em logs: `db-guard` mascara a senha; o
  `smoke`/`dml-check` imprimem apenas identidade do usuário/banco.
- SQL sempre via template tag do Prisma (`$queryRaw` com interpolação
  parametrizada) — **proibido** concatenar entrada do usuário em SQL; SQL bruto
  pontual exige justificativa registrada.
- Sem dados pessoais reais em testes.
- Consulta de diagnóstico (`conexao.ts`) não retorna credenciais.

## 10. Como reproduzir (resumo)

Procedimento completo de máquina nova a implantação: ver
[docs/development/migrations.md](../../development/migrations.md) §12.
