/**
 * Cliente Prisma da aplicação — SDD-00/00.05.
 *
 * Decisões (ADR-004/005 e §4/§5 da autorização 00.05):
 *  - Prisma ORM 7 + driver adapter `@prisma/adapter-mariadb` (obrigatório na v7;
 *    funciona com MySQL 8.4 e com o MariaDB provisório de desenvolvimento).
 *  - Conexão com o usuário DEDICADO da aplicação (`conselhos_app`), que possui
 *    apenas privilégios de DML — nunca root, nunca privilégios administrativos.
 *  - Charset/collation `utf8mb4` / `utf8mb4_unicode_ci` explícitos na sessão.
 *  - `timezone: "Z"` faz o driver executar `SET time_zone='+00:00'` em cada
 *    conexão, garantindo que `NOW()` == `UTC_TIMESTAMP()` (estratégia UTC do
 *    projeto) sem alterar configurações globais do servidor.
 *  - Falhas de conexão são propagadas como erro claro (sem credenciais).
 *
 * IMPORTANTE (ADR-005): este cliente NUNCA é importado diretamente pelos
 * módulos de negócio — ele fica atrás da camada de repositório, que exige o
 * escopo do conselho. O frontend (apps/web) e o packages/ui não podem
 * importá-lo; o ESLint impede isso por regra de imports.
 */
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import "../env.js";
import { PrismaClient } from "../generated/prisma/client.js";

/** Monta as opções de pool a partir da URL privada, sem expor a senha. */
function criarConfigPool() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL não configurada. Copie .env.example para .env na raiz do repositório e preencha as credenciais locais.",
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(
      "DATABASE_URL inválida (formato esperado: mysql://usuario:senha@host:porta/banco).",
    );
  }

  const database = parsed.pathname.replace(/^\//, "");
  if (!database) {
    throw new Error("DATABASE_URL sem nome de banco.");
  }

  return {
    host: parsed.hostname,
    port: parsed.port ? Number(parsed.port) : 3306,
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database,
    connectionLimit: 5,
    connectTimeout: 5_000,
    timezone: "Z", // sessão em UTC (ver comentário acima)
    // Charset/collation da sessão. NB: no driver `mariadb`, informar `charset`
    // SOBRESCREVE `collation` (fonte: connection-options.js), por isso define-se
    // apenas `collation` — que já implica utf8mb4. `utf8mb4_unicode_ci` existe
    // tanto no MySQL 8.4 quanto no MariaDB (o default do driver em algumas
    // versões é `utf8mb4_uca1400_ai_ci`, exclusivo do MariaDB).
    collation: "utf8mb4_unicode_ci",
  };
}

export const prisma = new PrismaClient({ adapter: new PrismaMariaDb(criarConfigPool()) });

/** Fecha o pool — usado pelos scripts de verificação para sair com exit limpo. */
export async function desconectar(): Promise<void> {
  await prisma.$disconnect();
}
