/**
 * SDD-00 / 00.05 — Contrato de persistência (Prisma + migrations).
 *
 * Valida: arquivos do Prisma presentes e no lugar, client gerado não
 * versionável, escopo da primeira migration respeitado (nenhuma entidade de
 * domínio antecipada), ausência de comandos destrutivos nos scripts npm,
 * guarda de identidade do banco e documentação obrigatória.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function ler(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}
function existe(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}
function versionavel(relativePath) {
  if (!existe(relativePath)) return false;
  try {
    execFileSync("git", ["check-ignore", "-q", relativePath], { cwd: root });
    return false;
  } catch {
    return true;
  }
}

test("estrutura Prisma existe em apps/api (schema, config e migrations)", () => {
  assert.ok(existe("apps/api/prisma/schema.prisma"), "schema.prisma é obrigatório");
  assert.ok(existe("apps/api/prisma.config.ts"), "prisma.config.ts é obrigatório na v7");
  assert.ok(
    existe("apps/api/prisma/migrations/migration_lock.toml"),
    "migration_lock.toml é obrigatório",
  );
  assert.match(ler("apps/api/prisma/migrations/migration_lock.toml"), /provider = "mysql"/);

  const migracoes = fs
    .readdirSync(path.join(root, "apps/api/prisma/migrations"), { withFileTypes: true })
    .filter((e) => e.isDirectory());
  assert.ok(migracoes.length >= 1, "pelo menos uma migration versionada deve existir");
  for (const dir of migracoes) {
    const sql = path.join("apps/api/prisma/migrations", dir.name, "migration.sql");
    assert.ok(existe(sql), `${sql} deve existir`);
  }
});

test("Prisma Client gerado não é versionável (gitignore/prettierignore/eslint)", () => {
  assert.ok(
    !versionavel("apps/api/src/generated/prisma/client.ts"),
    "client gerado não pode ser versionado",
  );
  assert.match(ler(".gitignore"), /apps\/api\/src\/generated\//, ".gitignore deve cobrir o gerado");
  assert.match(
    ler(".prettierignore"),
    /apps\/api\/src\/generated\//,
    ".prettierignore deve cobrir o gerado",
  );
  assert.match(
    ler("eslint.config.mjs"),
    /apps\/api\/src\/generated\/\*\*/,
    "eslint deve ignorar o gerado",
  );
});

test("escopo: nenhuma entidade de domínio antecipada no schema", () => {
  const schemaBruto = ler("apps/api/prisma/schema.prisma");
  // Comentários documentam as regras (ex.: "sem conselho_id"); as asserções
  // valem para o CÓDIGO do schema, não para a prosa dos comentários.
  const schema = schemaBruto
    .split("\n")
    .filter((linha) => !linha.trimStart().startsWith("//"))
    .join("\n");
  const modelos = [...schema.matchAll(/^model\s+(\w+)/gm)].map((m) => m[1]);

  // A única entidade autorizada em 00.05 é a tabela técnica global.
  assert.deepEqual(modelos, ["ConfigPlataforma"], `modelos encontrados: ${modelos.join(", ")}`);

  // Nada de autenticação, conselhos, usuários, reuniões, documentos etc.
  const proibidos =
    /concelho|usuario|user|auth|sessao|token|reuniao|membro|mandato|documento|voto|deliberacao|noticia|notificacao|adesao|vinculo|papel|permissao|auditoria/i;
  for (const modelo of modelos) {
    assert.ok(!proibidos.test(modelo), `modelo antecipado fora do escopo: ${modelo}`);
  }

  // Entidade global: não pode carregar chave de tenant (ADR-005 aplica-se às
  // entidades de domínio vinculadas a um conselho, não à configuração global).
  assert.ok(!schema.includes("conselho_id"), "config_plataforma não deve ter conselho_id");

  // Exclusão lógica e cascata não podem aparecer sem justificativa (§7).
  assert.ok(!/deletado_em|deleted_at/.test(schema), "exclusão lógica não aplicada nesta etapa");
  assert.ok(!/onDelete:\s*Cascade/.test(schema), "cascata proibida nesta etapa");
});

test("scripts npm: comandos db existem e nenhum é destrutivo", () => {
  const pkg = JSON.parse(ler("package.json"));
  const obrigatorios = [
    "db:generate",
    "db:validate",
    "db:smoke",
    "db:dml:check",
    "db:migrate:dev",
    "db:migrate:deploy",
    "db:migrate:status",
    "db:studio",
  ];
  for (const comando of obrigatorios) {
    assert.ok(pkg.scripts[comando], `script ${comando} é obrigatório (§11)`);
  }

  // Proibições da §10: nenhum script pode conter reset/push/destrutivo
  for (const [nome, comando] of Object.entries(pkg.scripts)) {
    assert.ok(!/migrate\s+reset/.test(comando), `script ${nome} não pode usar migrate reset`);
    assert.ok(!/db\s+push/.test(comando), `script ${nome} não pode usar db push`);
    assert.ok(!/--force/.test(comando), `script ${nome} não pode usar --force`);
  }

  // Comandos de desenvolvimento e studio passam pela guarda de identidade
  // (a guarda vive nos scripts da workspace, que é onde o Prisma roda)
  const api = JSON.parse(ler("apps/api/package.json"));
  for (const nome of ["db:migrate:dev", "db:studio", "db:migrate:deploy"]) {
    assert.match(
      api.scripts[nome] ?? "",
      /db-guard\.mjs/,
      `${nome} deve usar a guarda de identidade`,
    );
  }
  // check continua não-destrutivo e sem banco obrigatório
  assert.ok(
    !/migrate|db:smoke|dml/.test(pkg.scripts.check),
    "check não deve depender de banco ativo",
  );
});

test("configuração do Prisma: URL privada, shadow dedicada e sem url no schema", () => {
  const config = ler("apps/api/prisma.config.ts");
  assert.match(config, /MIGRATE_DATABASE_URL/, "CLI deve usar o usuário de migrations");
  assert.match(config, /SHADOW_DATABASE_URL/, "shadow database deve ser configurada");
  assert.match(config, /\.env/, "deve carregar o .env da raiz");

  const schema = ler("apps/api/prisma/schema.prisma");
  assert.ok(
    !/url\s*=/.test(schema),
    "a v7 não aceita url no bloco datasource (vai em prisma.config.ts)",
  );
  assert.match(schema, /provider = "mysql"/);
  assert.match(schema, /output\s*=/, "output do generator é obrigatório na v7");

  // O .env.example documenta as 4 URLs, sem credenciais reais
  const exemplo = ler(".env.example");
  for (const variavel of [
    "DATABASE_URL",
    "MIGRATE_DATABASE_URL",
    "SHADOW_DATABASE_URL",
    "TEST_DATABASE_URL",
  ]) {
    assert.ok(exemplo.includes(`${variavel}=`), `.env.example deve documentar ${variavel}`);
  }
  assert.ok(!exemplo.includes("root@"), "nenhuma URL pode usar root");
});

test("migration inicial: SQL aditivo, sem destruição e com charset utf8mb4", () => {
  const dirMigracoes = path.join(root, "apps/api/prisma/migrations");
  const pastas = fs
    .readdirSync(dirMigracoes, { withFileTypes: true })
    .filter((e) => e.isDirectory());
  assert.ok(pastas.length >= 1);

  for (const pasta of pastas) {
    const sql = ler(path.join("apps/api/prisma/migrations", pasta.name, "migration.sql"));
    assert.match(sql, /utf8mb4/, `${pasta.name}: deve fixar charset utf8mb4`);
    assert.match(sql, /unicode_ci/, `${pasta.name}: deve usar collation compatível com MySQL 8.4`);
    for (const proibido of ["DROP TABLE", "DROP DATABASE", "TRUNCATE", "DELETE FROM"]) {
      assert.ok(
        !sql.toUpperCase().includes(proibido),
        `${pasta.name}: contém comando destrutivo "${proibido}"`,
      );
    }
    assert.match(sql, /CREATE TABLE/, `${pasta.name}: deve criar tabela`);
  }
});

test("documentação de persistência obrigatória existe e é versionável", () => {
  for (const arquivo of [
    "docs/architecture/database.md",
    "docs/development/migrations.md",
    "docs/development/quality-gates.md",
    "apps/api/prisma/schema.prisma",
    "apps/api/prisma.config.ts",
  ]) {
    assert.ok(versionavel(arquivo), `${arquivo} deve existir e ser versionável`);
  }
  assert.match(ler("docs/architecture/database.md"), /multi-tenant/);
  assert.match(
    ler("docs/development/migrations.md"),
    /migrate reset/,
    "proibições devem estar documentadas",
  );
});
