# SDD-03 — Conselhos e adesão municipal

Status: proposto. Dependências: 02.

## Objetivo e escopo
Cadastro estadual/municipal, município IBGE, tipo, slug, solicitação, análise, aprovação, suspensão; configuração institucional.

## Critérios de aceite
Conselho aprovado ganha página e administração próprias; duplicidade bloqueada conforme tipo e município; isolamento testado.

## Microtarefas
### 03.01 — Cadastro estadual/municipal, município IBGE, tipo, slug, solicitação, análise, aprovação, suspensão
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

### 03.02 — Configuração institucional
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
