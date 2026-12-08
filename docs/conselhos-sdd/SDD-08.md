# SDD-08 — Área do conselheiro

Status: proposto. Dependências: 01, 05, 06, 07.

## Objetivo e escopo
Painel pessoal, próximos eventos, pauta, documentos autorizados, confirmação de presença, notificações e perfil.

## Critérios de aceite
Usuário vê somente seus vínculos e conteúdos autorizados; navegação por teclado e celular.

## Microtarefas
### 08.01 — Painel pessoal, próximos eventos, pauta, documentos autorizados, confirmação de presença, notificações e perfil
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
