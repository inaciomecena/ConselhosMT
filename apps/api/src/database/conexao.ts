/**
 * Verificação de conexão com o banco — SDD-00/00.05 (§14).
 *
 * Executa uma consulta simples parametrizada (template tag do Prisma, sem
 * concatenação de entrada do usuário — ADR-004/§13) e devolve a identidade
 * da sessão: usuário, banco, versão, charset, collation e fuso horário.
 *
 * Nenhum dado pessoal é consultado; nenhuma credencial aparece no resultado.
 */
import { prisma } from "./client.js";

export interface DiagnosticoConexao {
  /** Usuário efetivo da sessão (deve ser o usuário dedicado da aplicação). */
  usuario: string;
  /** Banco em uso (deve ser o banco dedicado da plataforma). */
  banco: string | null;
  /** Versão real do servidor (MySQL 8.4 na VM; MariaDB em dev provisório). */
  versao: string;
  charset_cliente: string;
  collation_conexao: string;
  fuso_sessao: string;
  /** `true` quando `NOW()` == `UTC_TIMESTAMP()` (sessão em UTC). */
  emUtc: boolean;
  /** Round-trip de caracteres acentuados em utf8mb4. */
  amostraUtf8: string;
  /** Resultado de `SELECT 1`. */
  consultaSimples: number;
}

interface LinhaSql {
  usuario: string;
  banco: string | null;
  versao: string;
  charset_cliente: string;
  collation_conexao: string;
  fuso_sessao: string;
  em_utc: boolean | number;
  amostra_utf8: string;
  consulta_simples: number;
}

/**
 * Consulta de diagnóstico. Usa template tag do Prisma (`$queryRaw`), que
 * parametriza o conteúdo — nenhuma string é concatenada em SQL.
 */
export async function verificarConexao(): Promise<DiagnosticoConexao> {
  const linhas = await prisma.$queryRaw<LinhaSql[]>`
    SELECT CURRENT_USER()  AS usuario,
           DATABASE()      AS banco,
           VERSION()       AS versao,
           @@character_set_client   AS charset_cliente,
           @@collation_connection   AS collation_conexao,
           @@session.time_zone      AS fuso_sessao,
           (NOW() = UTC_TIMESTAMP()) AS em_utc,
           'ação — ção — ê'         AS amostra_utf8,
           1                        AS consulta_simples
  `;

  const linha = linhas[0];
  if (!linha) {
    throw new Error("Consulta de diagnóstico não retornou linhas.");
  }

  return {
    usuario: linha.usuario,
    banco: linha.banco,
    versao: linha.versao,
    charset_cliente: linha.charset_cliente,
    collation_conexao: linha.collation_conexao,
    fuso_sessao: linha.fuso_sessao,
    emUtc: Boolean(linha.em_utc),
    amostraUtf8: linha.amostra_utf8,
    consultaSimples: Number(linha.consulta_simples),
  };
}
