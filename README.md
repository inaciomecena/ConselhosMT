# Conselhos MT

Plataforma Integrada de Gestão de Conselhos Estaduais e Municipais. Monorepo multi-tenant com portal público, área do membro e administração contextual. CEDRS é o conselho piloto, não uma exceção codificada.

## Especificação

A especificação mestre, o contrato dos agentes, a direção visual e o acompanhamento de progresso estão em [`docs/conselhos-sdd/`](docs/conselhos-sdd/README.md):

- `README.md` — visão geral, regras transversais, entidades e rotas
- `AGENTS.md` — contrato dos agentes
- `DESIGN.md` — direção visual obrigatória
- `PROGRESSO.md` — status, evidências e pendências por SDD

## Arquitetura (decisões em `docs/architecture/adr/` — ADR-001 a ADR-017)

```
apps/
  web/        Portal público e área do membro (Next.js/React)
  api/        Serviço de negócio e autorização (NestJS — monólito modular)
packages/
  ui/         Design system compartilhado (tokens e componentes)
```

Workspaces: `apps/web`, `apps/api`, `packages/ui`.

Os pacotes são esqueletos deliberadamente sem framework de runtime: Prisma é inicializado em SDD-00/00.05, NestJS em SDD-00/00.06 e Next.js em SDD-01/01.01 (ver `docs/architecture/environments.md` §6).

## Pré-requisitos

- Node.js LTS (ver `.nvmrc`) e npm >= 10
- MySQL 8.4+ ou MariaDB+ **nativo** (serviço do sistema — Windows/macOS/Linux). **Docker não é pré-requisito.**
- Git

## Ambiente local (SDD-00/00.03 — padrão SIGSEAF, sem Docker)

> Infraestrutura nativa: **MySQL como serviço do sistema** + Node + scripts `.bat`/`.sh`
> (mesmo padrão operacional do SIGSEAF). Docker não é usado nem exigido.

```sh
nvm use              # ou instale a versão do .nvmrc
npm ci               # dependências reproduzíveis pelo lockfile
cp .env.example .env # configuração local (não versionada) — ajuste as senhas
# MySQL nativo deve estar ativo (ver environments.md §3) e a base criada (§4)
npm run infra:status # deve reportar OK :3306
npm test             # testes estruturais
npm run typecheck    # verificação de tipos
./dev.sh             # dev no macOS/Linux (Windows: dev.bat)
./stop_system.sh     # para a aplicação preservando o banco (Windows: stop_system.bat)
```

Guia completo de ambientes, versões, troubleshooting e roteiro de nova máquina: [`docs/architecture/environments.md`](docs/architecture/environments.md).

## Comandos

| Comando                             | Descrição                                                                                                |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm ci`                            | Instala dependências exatas do lockfile                                                                  |
| `npm run lint` / `lint:fix`         | ESLint (validação / correção explícita)                                                                  |
| `npm run format` / `format:check`   | Prettier (escrita / verificação)                                                                         |
| `npm run typecheck`                 | Verificação de tipos em todas as workspaces                                                              |
| `npm test`                          | Testes estruturais e de qualidade                                                                        |
| `npm run db:validate`               | Validação estática do schema Prisma (sem banco)                                                          |
| `npm run db:generate`               | Gera o Prisma Client (`apps/api/src/generated/`, não versionado)                                         |
| `npm run db:migrate:dev`            | Cria/aplica migration — apenas em desenvolvimento local (guarda de identidade)                           |
| `npm run db:migrate:deploy`         | Aplica migrations versionadas (fluxo de implantação)                                                     |
| `npm run db:migrate:status`         | Consulta o estado das migrations                                                                         |
| `npm run db:smoke` / `db:dml:check` | Diagnóstico de conexão e round-trip DML (usuário dedicado, UTC)                                          |
| `npm run verify:repo`               | Integridade Git: segredos, Docker, docs/ADRs, lockfile                                                   |
| `npm run check`                     | **Todas as validações não-destrutivas** (o que a CI executa)                                             |
| `npm run infra:status`              | Checa portas 3306/3000/3001 (banco nativo, sem Docker)                                                   |
| `dev.bat` / `dev.sh`                | Dev local (instala deps e sobem API/Web quando existirem)                                                |
| `start_system.*` / `stop_system.*`  | Subida idempotente / parada seletiva por identidade de processo (banco e processos externos preservados) |

CI: GitHub Actions (`.github/workflows/ci.yml`) em PRs, push em `main` e execução manual —
mesmos comandos locais, sem Docker, sem segredos, permissão mínima. Detalhes: [`docs/development/quality-gates.md`](docs/development/quality-gates.md).

## Regras transversais

- Cada recurso privado pertence a um conselho; autorização no servidor por vínculo e permissão, nunca pelo ID enviado isoladamente.
- Dados de demonstração exclusivamente fictícios; nenhum segredo no repositório.
- Nenhuma publicação real antes dos gates de segurança (SDD-12).
