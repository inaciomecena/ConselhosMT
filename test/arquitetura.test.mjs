/**
 * SDD-00 / 00.01–00.04 — Contrato estrutural do repositório.
 * Verifica que a arquitetura monorepo proposta (README.md de conselhos-sdd)
 * está materializada, que as configurações raiz são válidas e que os
 * padrões de qualidade (00.04) estão presentes e consistentes.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readJson(relativePath) {
  const raw = fs.readFileSync(path.join(root, relativePath), "utf8");
  return JSON.parse(raw);
}

function existe(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

test("package.json raiz declara as workspaces apps/* e packages/*", () => {
  const pkg = readJson("package.json");
  assert.equal(pkg.private, true);
  assert.deepEqual(pkg.workspaces, ["apps/*", "packages/*"]);
  assert.ok(pkg.scripts.test, "script de teste é obrigatório");
  assert.ok(pkg.scripts.typecheck, "script de typecheck é obrigatório");
});

test("arquitetura proposta existe: apps/web, apps/api e packages/ui", () => {
  const esperado = ["apps/web", "apps/api", "packages/ui"];
  for (const dir of esperado) {
    const abs = path.join(root, dir);
    assert.ok(fs.statSync(abs).isDirectory(), `${dir} deve existir`);
    const pkg = readJson(path.join(dir, "package.json"));
    assert.equal(pkg.private, true, `${dir}/package.json deve ser privado`);
    assert.ok(pkg.name.startsWith("@conselhos/"), `${dir} deve usar o escopo @conselhos`);
    assert.ok(fs.statSync(path.join(abs, "src")).isDirectory(), `${dir}/src deve existir`);
    assert.ok(existe(path.join(dir, "tsconfig.json")), `${dir}/tsconfig.json deve existir`);
  }
});

test("tsconfig.base.json é JSON válido com strict habilitado", () => {
  const base = readJson("tsconfig.base.json");
  assert.equal(base.compilerOptions.strict, true);
  assert.equal(base.compilerOptions.noEmit, true);
});

test("credenciais locais não são versionáveis (.env ignorado, .env.example versionável)", () => {
  const gitignore = fs
    .readFileSync(path.join(root, ".gitignore"), "utf8")
    .split("\n")
    .map((linha) => linha.trim());

  // .env local pode existir (setup do roteiro), mas NUNCA pode ser versionado
  assert.ok(gitignore.includes(".env"), ".gitignore deve ignorar .env");
  assert.ok(gitignore.includes(".env.*"), ".gitignore deve ignorar variações .env.*");

  // O exemplo versionável precisa continuar permitido
  assert.ok(gitignore.includes("!.env.example"), ".env.example deve permanecer versionável");
  assert.ok(existe(".env.example"), ".env.example deve existir");

  // Se o .env local existir, o Git deve confirmar que ele está ignorado
  if (existe(".env")) {
    const res = spawnSync("git", ["check-ignore", "-q", ".env"], { cwd: root });
    assert.equal(res.status, 0, ".env existente deve ser ignorado pelo Git");
  }
});

test("README raiz documenta a arquitetura e aponta para docs/conselhos-sdd", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /docs\/conselhos-sdd/);
  assert.match(readme, /apps\/web/);
  assert.match(readme, /apps\/api/);
  assert.match(readme, /packages\/ui/);
});

test("infraestrutura segue o padrão SIGSEAF: sem Docker, com scripts .bat/.sh", () => {
  // Sem Docker em nenhum ambiente (revisão do ADR-011 — 2026-12-08)
  assert.ok(!existe("docker-compose.yml"), "docker-compose.yml não deve existir");
  assert.ok(!existe("Dockerfile"), "Dockerfile não deve existir");

  // Paridade de scripts Windows (VM) e macOS/Linux (padrão SIGSEAF)
  for (const script of [
    "dev.bat",
    "dev.sh",
    "start_system.bat",
    "start_system.sh",
    "stop_system.bat",
    "stop_system.sh",
  ]) {
    assert.ok(existe(script), `${script} deve existir`);
  }

  // Comandos npm de infraestrutura não podem invocar docker
  const pkg = readJson("package.json");
  for (const [nome, comando] of Object.entries(pkg.scripts)) {
    assert.ok(!/docker/i.test(comando), `script ${nome} não deve referenciar docker`);
  }
  assert.ok(pkg.scripts["infra:status"], "script infra:status é obrigatório");
});

test("scripts de qualidade obrigatórios existem e 'check' é não-destrutivo", () => {
  const pkg = readJson("package.json");
  for (const comando of ["lint", "lint:fix", "format", "format:check", "check"]) {
    assert.ok(pkg.scripts[comando], `script ${comando} é obrigatório (SDD-00/00.04 §6)`);
  }
  // Comandos de validação nunca alteram arquivos automaticamente
  assert.ok(!/--fix|--write/.test(pkg.scripts.check), "'check' não pode conter --fix/--write");
  assert.ok(!/--fix|--write/.test(pkg.scripts.lint), "'lint' não pode conter --fix");
  assert.ok(
    !/--fix|--write/.test(pkg.scripts["format:check"]),
    "'format:check' não pode conter --write",
  );
  // Correção é explícita e separada
  assert.ok(/--fix/.test(pkg.scripts["lint:fix"]), "'lint:fix' aplica correções");
  assert.ok(/--write/.test(pkg.scripts.format), "'format' aplica correções");
});

test("versão do Node consistente entre .nvmrc, engines e documentação", () => {
  const nvmrc = fs.readFileSync(path.join(root, ".nvmrc"), "utf8").trim();
  assert.match(nvmrc, /^\d+$/, ".nvmrc deve conter apenas o número da versão");
  const major = Number.parseInt(nvmrc, 10);
  assert.ok(major >= 22, `Node ${nvmrc} abaixo do mínimo suportado (>=22)`);

  const pkg = readJson("package.json");
  assert.ok(
    pkg.engines.node.includes(`${major}`),
    `engines.node (${pkg.engines.node}) deve mencionar o major do .nvmrc (${major})`,
  );
  assert.ok(pkg.engines.npm, "engines.npm é obrigatório");

  const ambientes = fs.readFileSync(path.join(root, "docs/architecture/environments.md"), "utf8");
  assert.ok(ambientes.includes(`.nvmrc`), "environments.md deve documentar o .nvmrc");
  assert.ok(ambientes.includes(nvmrc), `environments.md deve documentar a versão ${nvmrc}`);
});

test("especificações e ADRs obrigatórios existem", () => {
  const specs = [
    "docs/conselhos-sdd/README.md",
    "docs/conselhos-sdd/AGENTS.md",
    "docs/conselhos-sdd/DESIGN.md",
    "docs/conselhos-sdd/PROMPT-EXECUCAO.md",
    "docs/conselhos-sdd/PROGRESSO.md",
  ];
  for (let i = 0; i <= 13; i++) {
    specs.push(`docs/conselhos-sdd/SDD-${String(i).padStart(2, "0")}.md`);
  }
  for (const arquivo of specs) {
    assert.ok(existe(arquivo), `${arquivo} é obrigatório`);
  }

  assert.ok(existe("docs/architecture/adr/README.md"), "índice de ADRs é obrigatório");
  for (let i = 1; i <= 17; i++) {
    const adr = `docs/architecture/adr/ADR-${String(i).padStart(3, "0")}.md`;
    assert.ok(existe(adr), `${adr} é obrigatório`);
  }

  assert.ok(existe("docs/architecture/environments.md"), "environments.md é obrigatório");
  assert.ok(existe("docs/development/quality-gates.md"), "quality-gates.md é obrigatório");
  assert.ok(existe(".github/workflows/ci.yml"), "pipeline CI é obrigatório");
  assert.ok(existe("eslint.config.mjs"), "eslint.config.mjs é obrigatório");
  assert.ok(existe(".prettierrc.json"), ".prettierrc.json é obrigatório");
  assert.ok(existe(".editorconfig"), ".editorconfig é obrigatório");
});
