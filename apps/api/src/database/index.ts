/**
 * Barrel do módulo de persistência (SDD-00/00.05).
 *
 * O `prisma` exportado aqui é de uso INTERNO da camada de repositório do
 * backend (ADR-005). Frontend e packages/ui não podem importá-lo — regra
 * verificada pelo ESLint (`no-restricted-imports`).
 */
export { prisma, desconectar } from "./client.js";
export { verificarConexao } from "./conexao.js";
export type { DiagnosticoConexao } from "./conexao.js";
