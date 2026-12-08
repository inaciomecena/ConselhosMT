# SDD-07 — Documentos e transparência

Status: proposto. Dependências: 03, 02.

## Objetivo e escopo
Categorias, anexos, versões, atas, resoluções, legislação, visibilidade, revisão e publicação, download autorizado.

## Critérios de aceite
Arquivos privados não acessíveis por URL direta; validação MIME/tamanho, quarentena e histórico.

## Microtarefas
### 07.01 — Categorias, anexos, versões, atas, resoluções, legislação, visibilidade, revisão e publicação, download autorizado
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
