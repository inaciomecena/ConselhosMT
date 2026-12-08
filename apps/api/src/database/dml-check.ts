/**
 * Verificação de DML + timestamps UTC — SDD-00/00.05 (§14).
 *
 * Executa um ciclo completo de escrita/leitura/alteração/exclusão na tabela
 * `config_plataforma` usando o Prisma Client (cliente gerado + driver adapter)
 * com o usuário DEDICADO da aplicação (somente DML — sem privilégios de DDL).
 *
 * Uso recomendado contra o banco de TESTES (independente do desenvolvimento):
 *   DATABASE_URL=<url_testes> npm run db:dml:check
 *
 * Não deixa resíduos: a chave temporária é removida ao final (sucesso ou falha).
 * Não utiliza dados pessoais.
 */
import { prisma, desconectar } from "./client.js";

const CHAVE_TEMPORARIA = "__smoke_dml__";

async function main(): Promise<void> {
  const falhas: string[] = [];

  // Garante estado limpo de execuções anteriores interrompidas
  await prisma.configPlataforma.deleteMany({ where: { chave: CHAVE_TEMPORARIA } });

  const antes = await prisma.$queryRaw<
    { n: number }[]
  >`SELECT COUNT(*) AS n FROM config_plataforma`;
  const totalInicial = Number(antes[0]?.n ?? 0);

  // --- INSERT ---
  const criado = await prisma.configPlataforma.create({
    data: {
      chave: CHAVE_TEMPORARIA,
      valor: "round-trip de validacao",
      descricao: "linha temporaria criada pelo db:dml:check",
    },
  });

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(criado.id)) {
    falhas.push(`ID não opaco/UUID: ${criado.id}`);
  }

  // --- datas em UTC ---
  const agoraUtc = await prisma.$queryRaw<{ utc: Date }[]>`SELECT UTC_TIMESTAMP() AS utc`;
  const utcBanco = agoraUtc[0]?.utc;
  if (!utcBanco) {
    falhas.push("UTC_TIMESTAMP() não retornou valor");
  } else {
    const desvioMs = Math.abs(criado.criado_em.getTime() - utcBanco.getTime());
    if (desvioMs > 2_000) {
      falhas.push(
        `criado_em (${criado.criado_em.toISOString()}) difere do UTC do banco (${utcBanco.toISOString()}) em ${desvioMs}ms`,
      );
    }
    if (criado.criado_em.toISOString() !== criado.atualizado_em.toISOString()) {
      // na criação ambos devem ser o mesmo instante (arredondamento de ms aceito)
      const desvioCriacao = Math.abs(criado.criado_em.getTime() - criado.atualizado_em.getTime());
      if (desvioCriacao > 2_000) falhas.push("criado_em e atualizado_em divergem na criação");
    }
  }

  // --- SELECT ---
  const lido = await prisma.configPlataforma.findUnique({ where: { chave: CHAVE_TEMPORARIA } });
  if (!lido || lido.valor !== "round-trip de validacao")
    falhas.push("SELECT não recuperou a linha criada");

  // --- UPDATE (atualizado_em deve mudar) ---
  await new Promise((r) => setTimeout(r, 10));
  const atualizado = await prisma.configPlataforma.update({
    where: { chave: CHAVE_TEMPORARIA },
    data: { valor: "valor alterado" },
  });
  if (atualizado.valor !== "valor alterado") falhas.push("UPDATE não alterou o valor");
  if (atualizado.atualizado_em.getTime() <= criado.atualizado_em.getTime()) {
    falhas.push("atualizado_em não avançou após UPDATE");
  }

  // --- DELETE (limpeza) ---
  await prisma.configPlataforma.delete({ where: { chave: CHAVE_TEMPORARIA } });
  const restantes = await prisma.$queryRaw<
    { n: number }[]
  >`SELECT COUNT(*) AS n FROM config_plataforma`;
  const totalFinal = Number(restantes[0]?.n ?? 0);
  if (totalFinal !== totalInicial) {
    falhas.push(`resíduo no banco: ${totalInicial} -> ${totalFinal} linhas`);
  }

  console.log("== Round-trip DML (Prisma Client + usuário da aplicação) ==");
  console.log(`linhas antes/depois : ${totalInicial} / ${totalFinal} (sem resíduo)`);
  console.log(`ID opaco (UUID)     : ${criado.id}`);
  console.log(`criado_em (UTC)     : ${criado.criado_em.toISOString()}`);
  console.log(`atualizado_em (UTC) : ${atualizado.atualizado_em.toISOString()}`);
  console.log(`UTC do banco        : ${utcBanco?.toISOString() ?? "-"}`);

  if (falhas.length > 0) {
    console.error("\nFALHAS:");
    for (const f of falhas) console.error(`  ✖ ${f}`);
    process.exitCode = 1;
    return;
  }
  console.log("\nOK — INSERT/SELECT/UPDATE/DELETE validados sem resíduos.");
}

main()
  .catch((erro: unknown) => {
    const mensagem = erro instanceof Error ? erro.message.split("\n")[0] : String(erro);
    console.error(`\nFALHA no round-trip DML: ${mensagem}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    // Garante limpeza mesmo em caso de falha no meio do ciclo
    try {
      await prisma.configPlataforma.deleteMany({ where: { chave: CHAVE_TEMPORARIA } });
    } catch {
      /* já desconectado ou banco indisponível */
    }
    await desconectar();
  });
