#!/usr/bin/env node
/**
 * SDD-00/00.03 — status da infraestrutura local (padrão SIGSEAF, sem Docker).
 * Verifica portas em 127.0.0.1 e imprime orientação. Nenhum segredo é lido
 * nem impresso. Sai com código 1 se o MySQL não estiver acessível.
 */
import net from "node:net";

const ALVOS = [
  { porta: 3306, nome: "MySQL/MariaDB (nativo do sistema)", obrigatorio: true },
  { porta: 3000, nome: "Web (Next.js)", obrigatorio: false },
  { porta: 3001, nome: "API (NestJS)", obrigatorio: false },
];

function checar({ porta }) {
  return new Promise((resolve) => {
    const socket = net.connect({ host: "127.0.0.1", port: porta });
    socket.setTimeout(1500);
    socket.on("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.on("timeout", () => {
      socket.destroy();
      resolve(false);
    });
    socket.on("error", () => resolve(false));
  });
}

console.log("Status da infraestrutura — Conselhos MT (127.0.0.1)\n");

let dbOk = false;
for (const alvo of ALVOS) {
  const ok = await checar(alvo);
  if (alvo.obrigatorio) dbOk = ok;
  const marca = ok ? "OK  " : "DOWN";
  console.log(`  [${marca}] :${alvo.porta}  ${alvo.nome}`);
}

console.log("");
if (!dbOk) {
  console.log("MySQL não acessível em 127.0.0.1:3306.");
  console.log("  Windows (VM): verifique o serviço em services.msc ou `net start MySQL84`.");
  console.log(
    "  macOS/Linux:  ex.: `brew services start mariadb` ou `sudo systemctl start mysql`.",
  );
  console.log(
    "  Depois confirme as variáveis MYSQL_* / DATABASE_URL no .env (ver environments.md).",
  );
  process.exit(1);
}
console.log("Banco acessível. Próximos passos: aplicação das migrations (SDD-00/00.05).");
process.exit(0);
