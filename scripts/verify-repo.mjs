#!/usr/bin/env node
/**
 * SDD-00/00.04 — verificação de integridade do repositório (consciente de Git).
 * Diferente de test/arquitetura.test.js (que lê o filesystem), este script
 * verifica o que o Git realmente rastreia: segredos, Docker, artefatos e
 * documentos obrigatórios. Não destrutivo; exit 1 em caso de falha.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const falhas = [];

function git(...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

const rastreados = git("ls-files").split("\n").filter(Boolean);
// Arquivos novos ainda não commitados mas que SERÃO versionados (não ignorados)
const pendentes = git("ls-files", "--others", "--exclude-standard").split("\n").filter(Boolean);
// Arquivos presentes em disco (rastreados com remoção pendente são ignorados:
// a remoção já foi feita e será consolidada no próximo commit autorizado)
const emDisco = rastreados.filter((f) => existsSync(path.join(root, f)));
const candidatos = [...new Set([...emDisco, ...pendentes])];

// 1. Nenhum arquivo de ambiente ou segredo versionável
const proibidos = [
  {
    teste: (f) => f === ".env" || (/^\.env\./.test(f) && f !== ".env.example"),
    msg: "arquivo .env versionável",
  },
  { teste: (f) => /\.(pem|key|p12|pfx)$/i.test(f), msg: "chave/certificado versionável" },
  { teste: (f) => /(^|\/)id_(rsa|ed25519|ecdsa)/.test(f), msg: "chave SSH versionável" },
  {
    teste: (f) =>
      f === "docker-compose.yml" || f === "Dockerfile" || /^docker-compose\..*\.yml$/.test(f),
    msg: "infraestrutura Docker (proibida — ADR-011)",
  },
];
for (const arquivo of candidatos) {
  for (const { teste, msg } of proibidos) {
    if (teste(arquivo)) falhas.push(`${arquivo}: ${msg}`);
  }
}

// 2. Varredura de padrões de credencial em arquivos de texto rastreados
const padrõesCredencial = [
  /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /(?<![A-Za-z0-9+/=_-])(AKIA[0-9A-Z]{16})(?![A-Za-z0-9+/=_-])/,
  /ghp_[A-Za-z0-9]{36}/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/,
];
const textuais = rastreados.filter(
  (f) =>
    /\.(md|json|mjs?|cjs?|ts|tsx|ya?ml|env\.example|editorconfig|gitignore|gitattributes|nvmrc)$/i.test(
      f,
    ) || f === ".env.example",
);
for (const arquivo of textuais) {
  const caminho = path.join(root, arquivo);
  if (!existsSync(caminho)) continue;
  const conteudo = readFileSync(caminho, "utf8");
  for (const padrao of padrõesCredencial) {
    if (padrao.test(conteudo)) falhas.push(`${arquivo}: possível credencial (${padrao})`);
  }
}

// 3. Documentação obrigatória: presente e não ignorada (ou seja, versionável;
//    em CI já estará commitada — o check é o mesmo antes e depois do commit)
function versionavel(arquivo) {
  const caminho = path.join(root, arquivo);
  if (!existsSync(caminho)) return false;
  try {
    execFileSync("git", ["check-ignore", "-q", arquivo], { cwd: root });
    return false; // saída 0 = ignorado
  } catch {
    return true; // saída 1 = não ignorado
  }
}
const obrigatórios = [
  "package.json",
  "package-lock.json",
  ".nvmrc",
  ".editorconfig",
  ".prettierrc.json",
  ".prettierignore",
  "eslint.config.mjs",
  ".github/workflows/ci.yml",
  "docs/development/quality-gates.md",
  "docs/development/migrations.md",
  "docs/architecture/database.md",
  "docs/architecture/environments.md",
  "apps/api/prisma/schema.prisma",
  "apps/api/prisma.config.ts",
  "docs/conselhos-sdd/README.md",
  "docs/conselhos-sdd/AGENTS.md",
  "docs/conselhos-sdd/DESIGN.md",
  "docs/conselhos-sdd/PROGRESSO.md",
  "docs/conselhos-sdd/SDD-00.md",
  "docs/conselhos-sdd/SDD-01.md",
];
for (let i = 1; i <= 17; i++) {
  obrigatórios.push(`docs/architecture/adr/ADR-${String(i).padStart(3, "0")}.md`);
}
obrigatórios.push("docs/architecture/adr/README.md");

for (const arquivo of obrigatórios) {
  if (!versionavel(arquivo)) falhas.push(`${arquivo}: obrigatório e ausente/não versionável`);
}

// 4. Lockfile consistente com package.json (nome/versão raiz)
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const lock = JSON.parse(readFileSync(path.join(root, "package-lock.json"), "utf8"));
if (lock.name !== pkg.name || lock.version !== pkg.version) {
  falhas.push("package-lock.json inconsistente com package.json (nome/versão)");
}
if (lock.lockfileVersion < 3) {
  falhas.push(`lockfileVersion ${lock.lockfileVersion} < 3 (npm moderno exigido)`);
}

// 5. Variações públicas sensíveis (NEXT_PUBLIC com segredo)
const envExemplo = existsSync(path.join(root, ".env.example"))
  ? readFileSync(path.join(root, ".env.example"), "utf8")
  : "";
for (const linha of envExemplo.split("\n")) {
  if (/^NEXT_PUBLIC_/.test(linha) && /(PASSWORD|SECRET|TOKEN|KEY|PRIVATE)/i.test(linha)) {
    falhas.push(`.env.example: variável pública com aparência de segredo — ${linha.split("=")[0]}`);
  }
}

if (falhas.length > 0) {
  console.error("verify:repo — FALHAS:");
  for (const f of falhas) console.error(`  ✖ ${f}`);
  process.exit(1);
}
console.log(
  `verify:repo — OK (${rastreados.length} arquivos rastreados verificados; sem segredos, sem Docker, docs/ADRs completos).`,
);
