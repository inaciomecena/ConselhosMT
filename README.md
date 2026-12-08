# Conselhos MT

Plataforma Integrada de Gestão de Conselhos Estaduais e Municipais. Monorepo multi-tenant com portal público, área do membro e administração contextual. CEDRS é o conselho piloto, não uma exceção codificada.

## Especificação

A especificação mestre, o contrato dos agentes, a direção visual e o acompanhamento de progresso estão em [`docs/conselhos-sdd/`](docs/conselhos-sdd/README.md):

- `README.md` — visão geral, regras transversais, entidades e rotas
- `AGENTS.md` — contrato dos agentes
- `DESIGN.md` — direção visual obrigatória
- `PROGRESSO.md` — status, evidências e pendências por SDD

## Arquitetura (proposta, ADR pendente — SDD-00/00.02)

```
apps/
  web/        Portal público e área do membro (Next.js/React — a validar no ADR)
  api/        Serviço de negócio e autorização (NestJS — a validar no ADR)
packages/
  ui/         Design system compartilhado (tokens e componentes)
```

Workspaces: `apps/web`, `apps/api`, `packages/ui`.

Os pacotes são esqueletos deliberadamente sem framework de runtime: a stack é validada pelo ADR da microtarefa 00.02 antes de qualquer dependência de framework ser instalada.

## Pré-requisitos

- Node.js LTS (ver `.nvmrc`) e npm >= 10
- Docker Desktop/Engine com plugin Compose v2 (ambiente local; **não** exigido em produção)
- Git

## Ambiente local (SDD-00/00.03)

```sh
nvm use              # ou instale a versão do .nvmrc
npm ci               # dependências reproduzíveis pelo lockfile
cp .env.example .env # configuração local (não versionada) — ajuste as senhas
npm run infra:up     # sobe o MySQL 8.4 (healthcheck em alguns segundos)
npm run infra:status # deve mostrar "healthy"
npm test             # testes estruturais
npm run typecheck    # verificação de tipos
npm run infra:down   # para preservando os dados
```

Guia completo de ambientes, versões, troubleshooting e roteiro de nova máquina: [`docs/architecture/environments.md`](docs/architecture/environments.md).

> ⚠️ `docker compose down -v` **exclui dados locais** (procedimento destrutivo; não há script npm para ele).

## Comandos

| Comando | Descrição |
|---|---|
| `npm ci` | Instala dependências exatas do lockfile |
| `npm test` | Testes (Node test runner) |
| `npm run typecheck` | Verificação de tipos em todas as workspaces |
| `npm run infra:up` / `infra:down` / `infra:status` / `infra:logs` | Ciclo de vida do MySQL local (não destrutivo) |

## Regras transversais

- Cada recurso privado pertence a um conselho; autorização no servidor por vínculo e permissão, nunca pelo ID enviado isoladamente.
- Dados de demonstração exclusivamente fictícios; nenhum segredo no repositório.
- Nenhuma publicação real antes dos gates de segurança (SDD-12).
