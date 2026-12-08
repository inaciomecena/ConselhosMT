/**
 * Smoke test de conexão — SDD-00/00.05 (§14: "conexão real com banco
 * dedicada" e "consulta SQL simples").
 *
 * Execução: `npm run db:smoke`
 * Sai com exit 0 quando a conexão, o usuário dedicado, o charset utf8mb4 e a
 * sessão em UTC estão corretos; exit 1 caso contrário. Não altera nada no banco.
 */
import { desconectar } from "./client.js";
import { verificarConexao } from "./conexao.js";

async function main(): Promise<void> {
  const d = await verificarConexao();

  console.log("== Diagnóstico de conexão ==");
  console.log(`usuário          : ${d.usuario}`);
  console.log(`banco            : ${d.banco ?? "(nenhum)"}`);
  console.log(`versão do servidor: ${d.versao}`);
  console.log(`charset cliente  : ${d.charset_cliente}`);
  console.log(`collation conexão: ${d.collation_conexao}`);
  console.log(`fuso da sessão   : ${d.fuso_sessao}`);
  console.log(`sessão em UTC    : ${d.emUtc ? "sim" : "NÃO"}`);
  console.log(`utf8mb4 round-trip: ${d.amostraUtf8}`);
  console.log(`SELECT 1         : ${d.consultaSimples}`);

  const falhas: string[] = [];
  if (d.consultaSimples !== 1) falhas.push("consulta simples não retornou 1");
  if (d.charset_cliente !== "utf8mb4")
    falhas.push(`charset deveria ser utf8mb4 (obtido: ${d.charset_cliente})`);
  if (d.amostraUtf8 !== "ação — ção — ê") falhas.push("round-trip utf8mb4 falhou");
  if (!d.emUtc) falhas.push(`sessão não está em UTC (fuso: ${d.fuso_sessao})`);
  if (!/^conselhos_(app|test_app)@/.test(d.usuario))
    falhas.push(`usuário inesperado: ${d.usuario}`);
  if (!/^conselhos_/.test(d.banco ?? "")) falhas.push(`banco inesperado: ${d.banco ?? "(nenhum)"}`);

  if (falhas.length > 0) {
    console.error("\nFALHAS:");
    for (const f of falhas) console.error(`  ✖ ${f}`);
    process.exitCode = 1;
    return;
  }
  console.log("\nOK — conexão dedicada validada.");
}

main()
  .catch((erro: unknown) => {
    // Mensagens do Prisma/Driver podem conter a URL; imprimimos apenas o resumo.
    const mensagem = erro instanceof Error ? erro.message.split("\n")[0] : String(erro);
    console.error(`\nFALHA ao conectar: ${mensagem}`);
    process.exitCode = 1;
  })
  .finally(() => desconectar());
