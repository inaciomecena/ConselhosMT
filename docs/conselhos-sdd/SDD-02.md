# SDD-02 — Identidade e autorização

Status: proposto. Dependências: 00.

## Objetivo e escopo
Cadastro de usuários, convite, recuperação, sessões, MFA para administradores, RBAC contextual; vínculo usuário-conselho.

## Critérios de aceite
Testar expiração, revogação, acesso negado e usuário com múltiplos vínculos.

## Microtarefas
### 02.01 — Cadastro de usuários, convite, recuperação, sessões, MFA para administradores, RBAC contextual
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

### 02.02 — Vínculo usuário-conselho
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
