# SDD-09 — Sessões, presença e deliberações

Status: proposto. Dependências: 05, 06, 07.

## Objetivo e escopo
Registro de presença, pauta por item, propostas, votação quando habilitada, quórum parametrizado, decisões e minuta de ata.

## Critérios de aceite
Sem regra de quórum presumida; bloqueio de fechamento sem configuração válida; correções auditadas.

## Microtarefas
### 09.01 — Registro de presença, pauta por item, propostas, votação quando habilitada, quórum parametrizado, decisões e minuta de ata
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
