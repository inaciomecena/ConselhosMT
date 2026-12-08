#!/usr/bin/env node
/**
 * SDD-00/00.05 — guarda de identidade do banco de destino.
 *
 * Executado antes de qualquer comando de migration de desenvolvimento
 * (`db:migrate:dev`, `db:studio`) e de implantação (`db:migrate:deploy`).
 *
 * Regras:
 *  - nunca imprime credenciais (senha mascarada);
 *  - comandos de DESENVOLVIMENTO só rodam contra banco local (127.0.0.1/
 *    localhost/::1) e com NODE_ENV !== production;
 *  - `migrate deploy` (implantação) exige confirmação explícita quando o
 *    alvo não for local: DB_CONFIRM_DEPLOY=1;
 *  - aborta com exit 1 se DATABASE_URL estiver ausente/vazia.
 *
 * Uso:  node scripts/db-guard.mjs [--deploy]
 */
import { config as loadEnv } from "dotenv";
import { fileURLToPath } from "node:url";

loadEnv({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });

const ehDeploy = process.argv.includes("--deploy");
// Mesma precedência usada por apps/api/prisma.config.ts: a CLI de migrations
// usa o usuário de migrations; sem ele, cai para a URL da aplicação.
const url = process.env.MIGRATE_DATABASE_URL ?? process.env.DATABASE_URL ?? "";

if (!url.trim()) {
  console.error(
    "db-guard: MIGRATE_DATABASE_URL/DATABASE_URL ausente ou vazia — configure o arquivo .env na raiz do repositório.",
  );
  process.exit(1);
}

let parsed;
try {
  parsed = new URL(url);
} catch {
  console.error(
    "db-guard: DATABASE_URL não é uma URL válida (não é possível confirmar o banco de destino).",
  );
  process.exit(1);
}

// Identidade do alvo, SEM credenciais
const identidade = `${parsed.protocol}//${parsed.username || "(sem usuário)"}:***@${parsed.hostname}:${parsed.port || "3306"}${parsed.pathname}`;
const host = parsed.hostname;
const local = host === "127.0.0.1" || host === "localhost" || host === "::1" || host === "[::1]";
const producao = process.env.NODE_ENV === "production";

console.log(`db-guard: banco de destino ${identidade}`);
if (process.env.MIGRATE_DATABASE_URL) {
  console.log(
    "db-guard: usuário de migrations (DDL) — a aplicação usa DATABASE_URL (somente DML).",
  );
}

if (!ehDeploy) {
  // Comandos de desenvolvimento: somente ambiente local
  if (producao) {
    console.error(
      "db-guard: BLOQUEADO — NODE_ENV=production; comandos de desenvolvimento nunca rodam em produção.",
    );
    process.exit(1);
  }
  if (!local && process.env.DB_ALLOW_REMOTE !== "1") {
    console.error(`db-guard: BLOQUEADO — alvo remoto (${host}) para comando de desenvolvimento.`);
    console.error(
      "           Use db:migrate:deploy para implantação, ou defina DB_ALLOW_REMOTE=1 apenas se tiver certeza.",
    );
    process.exit(1);
  }
  console.log("db-guard: OK (ambiente de desenvolvimento local).");
  process.exit(0);
}

// Implantação (migrate deploy)
if (local) {
  console.log("db-guard: OK (implantação em banco local).");
  process.exit(0);
}
if (process.env.DB_CONFIRM_DEPLOY === "1") {
  console.log("db-guard: OK (alvo remoto confirmado via DB_CONFIRM_DEPLOY=1).");
  process.exit(0);
}
console.error(`db-guard: BLOQUEADO — implantação para alvo remoto (${host}) sem confirmação.`);
console.error("           Defina DB_CONFIRM_DEPLOY=1 após revisar o banco de destino acima.");
process.exit(1);
