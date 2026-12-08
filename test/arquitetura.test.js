"use strict";

/**
 * SDD-00 / 00.01 — Contrato estrutural do repositório.
 * Verifica que a arquitetura monorepo proposta (README.md de conselhos-sdd)
 * está materializada e que as configurações raiz são válidas.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function readJson(relativePath) {
  const raw = fs.readFileSync(path.join(root, relativePath), "utf8");
  return JSON.parse(raw);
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
    assert.ok(
      fs.statSync(path.join(abs, "src")).isDirectory(),
      `${dir}/src deve existir`
    );
    assert.ok(
      fs.existsSync(path.join(abs, "tsconfig.json")),
      `${dir}/tsconfig.json deve existir`
    );
  }
});

test("tsconfig.base.json é JSON válido com strict habilitado", () => {
  const base = readJson("tsconfig.base.json");
  assert.equal(base.compilerOptions.strict, true);
  assert.equal(base.compilerOptions.noEmit, true);
});

test("nenhum arquivo .env ou segredo versionável está presente", () => {
  const suspeitos = [".env", ".env.local", ".env.production"];
  for (const nome of suspeitos) {
    assert.ok(
      !fs.existsSync(path.join(root, nome)),
      `${nome} não deve estar no repositório`
    );
  }
});

test("README raiz documenta a arquitetura e aponta para docs/conselhos-sdd", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /docs\/conselhos-sdd/);
  assert.match(readme, /apps\/web/);
  assert.match(readme, /apps\/api/);
  assert.match(readme, /packages\/ui/);
});
