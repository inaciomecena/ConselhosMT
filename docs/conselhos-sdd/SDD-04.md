# SDD-04 — Portal público

Status: proposto. Dependências: 01, 03.

## Objetivo e escopo
Home estadual, diretório de conselhos, páginas por slug, sobre, composição pública, legislação, notícias, contatos, agenda e busca.

## Critérios de aceite
Somente conteúdo publicado aparece; SEO, URLs estáveis, mobile e estados vazios.

## Microtarefas
### 04.01 — Home estadual, diretório de conselhos, páginas por slug, sobre, composição pública, legislação, notícias, contatos, agenda e busca
- Implementar somente este requisito; identificar arquivos existentes e contratos afetados antes de editar.
- Cobrir caminho nominal, erro e autorização quando aplicável. Para UI, seguir DESIGN.md e validar renderização.
- Aceite: demonstrar o comportamento descrito com teste ou evidência reproduzível.
- Parada: registrar resultado em PROGRESSO.md antes de iniciar outra tarefa.

## Validação e limites
Executar lint, typecheck, testes unitários e de integração pertinentes; E2E para fluxos de usuário. Usar scripts reais do repositório (proposta inicial: npm run lint, npm run typecheck, npm test, npm run test:e2e). Não alterar módulos alheios, não publicar em produção, não assumir regras legais. Entregar migrations, contratos API e documentação quando afetados.
