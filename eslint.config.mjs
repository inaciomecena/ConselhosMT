// Configuração centralizada de lint — SDD-00/00.04 (compatível com npm Workspaces).
// Flat config (ESLint 10 + typescript-eslint 8). Regras de framework
// (Next.js/NestJS) NÃO estão aqui: serão complementadas nas microtarefas de
// inicialização (SDD-01/01.01 e SDD-00/00.06) — ver docs/development/quality-gates.md.
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  {
    // Arquivos gerados, builds e dependências nunca são lintados
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/coverage/**",
      "logs/**",
      "var/**",
      "**/*.min.js",
      "package-lock.json",
      "apps/api/src/generated/**",
      "docs/conselhos-sdd/**",
      "docs/architecture/adr/**",
      ".agents/skills/**",
      "apps/web/next-env.d.ts",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "module",
      globals: { ...globals.node },
    },
  },
  {
    // Regras transversais de qualidade e segurança (não dependem de framework)
    rules: {
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-var": "error",
      "prefer-const": "error",
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-script-url": "error",
      "no-constant-binary-expression": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Importações proibidas: profundas (use a superfície pública do pacote)
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/packages/*/src/**", "@conselhos/*/src/**"],
              message:
                "Importe a superfície pública do pacote (index), nunca caminhos internos de src/.",
            },
          ],
        },
      ],
    },
  },
  {
    // Frontend não importa a API nem o backend importa UI (arquitetura modular)
    files: ["apps/web/**/*.{ts,tsx,js,mjs}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/apps/api/**", "@conselhos/api"],
              message: "apps/web não importa apps/api — comunicação via HTTP (ADR-014).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["apps/api/**/*.{ts,tsx,js,mjs}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/apps/web/**", "**/packages/ui/**", "@conselhos/web", "@conselhos/ui"],
              message: "apps/api não importa frontend/UI (ADR-003/008).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["packages/ui/**/*.{ts,tsx,js,mjs}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/apps/**", "@conselhos/api", "@conselhos/web"],
              message: "packages/ui é camada base: não importa apps (ADR-001/008).",
            },
          ],
        },
      ],
    },
  },
  {
    // Testes e scripts de infraestrutura rodam em Node
    files: ["test/**/*.{js,mjs,ts}", "scripts/**/*.{js,mjs,ts}"],
    languageOptions: { globals: { ...globals.node } },
  },
  // Desativa regras de estilo conflitantes com o Prettier (última posição)
  prettier,
);
