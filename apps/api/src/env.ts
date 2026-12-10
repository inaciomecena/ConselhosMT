/**
 * Carregamento das variáveis de ambiente — SDD-00/00.05.
 *
 * O `.env` vive na RAIZ do monorepo (compartilhado por web/api), enquanto o
 * código roda em `apps/api`. Este módulo resolve o caminho a partir do
 * próprio arquivo (e não do diretório de trabalho), para que o resultado
 * seja o mesmo rodando da raiz, de apps/api ou via npm workspace.
 *
 * Importado por qualquer módulo que precise de variáveis de ambiente
 * (ex.: `database/client.ts`). Nenhum segredo é versionado: `.env` está
 * no `.gitignore` e apenas `.env.example` é versionável.
 */
import { config as loadEnv } from "dotenv";
import { fileURLToPath, URL } from "node:url";

loadEnv({
  path: fileURLToPath(new URL("../../../.env", import.meta.url)),
  quiet: true,
});
