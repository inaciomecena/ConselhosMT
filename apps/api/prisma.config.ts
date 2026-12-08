/**
 * Configuração do Prisma CLI — SDD-00/00.05 (Prisma ORM 7).
 *
 * A v7 não carrega `.env` automaticamente e exige `prisma.config.ts`
 * (substitui `url`/`directUrl`/`shadowDatabaseUrl` do bloco `datasource`).
 * O `.env` vive na RAIZ do monorepo (não em apps/api), daí o caminho
 * resolvido relativamente a ESTE arquivo e não ao diretório de execução.
 *
 * Separação de usuários (§5 da autorização 00.05):
 *  - CLI de migrations usa MIGRATE_DATABASE_URL (usuário `conselhos_migrate`,
 *    com privilégios de DDL apenas nos bancos desta plataforma);
 *  - a aplicação usa DATABASE_URL (usuário `conselhos_app`, somente DML);
 *  - shadow database dedicada em SHADOW_DATABASE_URL (nunca um banco de
 *    outro sistema). Ver docs/architecture/database.md.
 *
 * `process.env` (e não o helper `env()`) para que `prisma generate`/`validate`
 * rodem em CI sem banco configurado; comandos que exigem conexão falham com
 * erro claro se a variável estiver vazia.
 */
import { config as loadEnv } from "dotenv";
import { fileURLToPath } from "node:url";
import { defineConfig } from "prisma/config";

loadEnv({ path: fileURLToPath(new URL("../../.env", import.meta.url)), quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.MIGRATE_DATABASE_URL ?? process.env.DATABASE_URL ?? "",
    shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL ?? "",
  },
});
