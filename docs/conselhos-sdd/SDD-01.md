# SDD-01 — Design system e frontend

Status: proposto. Dependências: 00.

## Objetivo e escopo
Definir tokens, tipografia, grid, componentes, navegação pública e administrativa; prototipar home, agenda e painel; documentar DESIGN.md.

## Critérios de aceite
Capturas desktop/mobile aprovadas; contraste AA; teclado; componentes sem duplicação.

## Microtarefas
### 01.01 — Definir tokens, tipografia, grid, componentes, navegação pública e administrativa
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

### 01.02 — Prototipar home, agenda e painel
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

### 01.03 — Documentar DESIGN.md
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
