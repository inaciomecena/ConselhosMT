# SDD-13 — Homologação e implantação

Status: proposto. Dependências: 00–12.

## Objetivo e escopo
Seed fictício, E2E dos fluxos, acessibilidade, desempenho, runbook, rollback, piloto CEDRS e município fictício.

## Critérios de aceite
Fluxo completo aprovado em ambiente de teste; nenhum dado fictício em produção; evidências e pendências registradas.

## Microtarefas
### 13.01 — Seed fictício, E2E dos fluxos, acessibilidade, desempenho, runbook, rollback, piloto CEDRS e município fictício
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
