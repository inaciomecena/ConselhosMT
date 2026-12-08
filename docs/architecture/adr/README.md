# Architecture Decision Records — Conselhos MT

Diretório de decisões arquiteturais da Plataforma Integrada de Gestão de Conselhos Estaduais e Municipais.

- Origem do escopo: autorização SDD-00/00.02 e `docs/conselhos-sdd/{README,AGENTS,DESIGN}.md`.
- Estado da especificação mestre: `docs/conselhos-sdd/`.

## Convenções

- **Formato:** Identificador, Título, Status, Contexto, Problema, Alternativas consideradas, Decisão adotada, Justificativa, Consequências (positivas e negativas), Riscos, Critérios de revisão futura.
- **Status:** `Proposto` → `Aceito` → `Superseded` (por ADR posterior) ou `Revertido`.
- Toda mudança de contrato, stack ou design exige novo ADR ou emenda explícita neste diretório (regra do AGENTS.md).
- Nenhuma decisão aqui substitui validação institucional/regimental (ver ADR-017).

## Índice

| ADR | Título | Status |
|---|---|---|
| [ADR-001](ADR-001.md) | Organização do monorepo | Aceito |
| [ADR-002](ADR-002.md) | Stack tecnológica do frontend | Aceito |
| [ADR-003](ADR-003.md) | Stack tecnológica do backend | Aceito |
| [ADR-004](ADR-004.md) | Banco de dados e ORM | Aceito |
| [ADR-005](ADR-005.md) | Arquitetura multi-tenant | Aceito |
| [ADR-006](ADR-006.md) | Autenticação e autorização | Aceito |
| [ADR-007](ADR-007.md) | Armazenamento de documentos | Aceito |
| [ADR-008](ADR-008.md) | Design system e identidade visual | Aceito |
| [ADR-009](ADR-009.md) | Estratégia de testes | Aceito |
| [ADR-010](ADR-010.md) | Segurança, auditoria e LGPD | Aceito |
| [ADR-011](ADR-011.md) | Estratégia de implantação e ambientes | Aceito |
| [ADR-012](ADR-012.md) | Cache, filas e processamento assíncrono | Aceito |
| [ADR-013](ADR-013.md) | Publicação, SEO e acessibilidade dos portais | Aceito |
| [ADR-014](ADR-014.md) | Versionamento e contratos da API | Aceito |
| [ADR-015](ADR-015.md) | Observabilidade, logs e tratamento de erros | Aceito |
| [ADR-016](ADR-016.md) | Modelo de agenda e reuniões | Aceito |
| [ADR-017](ADR-017.md) | Regras institucionais parametrizáveis | Aceito |

## Política de versões (comum a ADR-002/003/004)

- Somente versões **estáveis** (sem beta, RC ou experimental) e **compatíveis entre si**, fixadas no `package-lock.json` na microtarefa 00.03.
- Faixas de referência mínima a confirmar no 00.03: TypeScript 5.x, React 19.x ou superior estável, Next.js 15.x ou superior estável, NestJS 11.x ou superior estável, Prisma 6.x ou superior estável, Tailwind CSS 4.x ou superior estável.
- Atualizações de versão só por ADR ou registro em PROGRESSO.md, com testes executados.

## Matriz de responsabilidades dos módulos

| Módulo | Responsabilidade | Não é responsabilidade |
|---|---|---|
| `apps/web` | Renderização dos 3 ambientes de UI, SEO público, orquestração de chamadas à API | Regras de negócio, autorização, persistência |
| `apps/api` | Domínio, autorização no servidor, validação, auditoria, contratos REST | UI, regras visuais |
| `apps/api → módulo auth` | Sessões, convites, recuperação, permissões por vínculo | Definição de cargos/regimento |
| `apps/api → módulo conselhos` | Tenants, adesão, configuração institucional | Regras regimentais universais (ADR-017) |
| `apps/api → módulo reunioes` | Reunião, pauta, convocação, presença, ata, deliberação | Integração com Google Meet/Calendar |
| `apps/api → módulo documentos` | Versões, controle de acesso, publicação, auditoria | Armazenamento binário direto (ADR-007) |
| `packages/ui` | Tokens, tipografia, paleta, componentes acessíveis, layouts | Regras de negócio, dados |
| `packages/ui` → theming | Personalização institucional **controlada** por conselho | Customização irrestrita |
