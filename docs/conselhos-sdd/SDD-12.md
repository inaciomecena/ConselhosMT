# SDD-12 — Segurança, LGPD e auditoria

Status: proposto. Dependências: 00–03; transversal desde o início.

## Objetivo e escopo
Matriz de acesso, logs de eventos, retenção, exportação autorizada, backup/restauração, rate limit, proteção XSS/CSRF e uploads.

## Critérios de aceite
Testes IDOR entre dois conselhos; restauração demonstrada; logs sem tokens ou dados excessivos.

## Microtarefas
### 12.01 — Matriz de acesso, logs de eventos, retenção, exportação autorizada, backup/restauração, rate limit, proteção XSS/CSRF e uploads
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
