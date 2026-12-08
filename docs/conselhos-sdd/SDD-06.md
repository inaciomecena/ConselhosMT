# SDD-06 — Agenda e reuniões

Status: proposto. Dependências: 03, 05.

## Objetivo e escopo
Calendário, reuniões ordinárias/extraordinárias, local, modalidade, link Meet manual, pauta, convocação, confirmação, cancelamento e reagendamento.

## Critérios de aceite
Fuso America/Cuiaba; calendário/lista coerentes; link restrito por padrão; exportação ICS.

## Microtarefas
### 06.01 — Calendário, reuniões ordinárias/extraordinárias, local, modalidade, link Meet manual, pauta, convocação, confirmação, cancelamento e reagendamento
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
