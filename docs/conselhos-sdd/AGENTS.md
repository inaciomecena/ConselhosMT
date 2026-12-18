# Contrato dos agentes
Leia README, DESIGN e SDD alvo. Execute uma microtarefa por sessão. Audite antes de editar. Informe arquivos previstos e dependências. Não altere contratos, stack ou design sem ADR. Não desative testes nem invente evidências. Faça migrations aditivas e teste rollback quando viável. Registre comando, resultado, arquivos, pendências e próximo ID em PROGRESSO.md. Pare se requisito regimental, acesso ou dependência estiver indefinido.

## Diretrizes adicionais (SDD-00/00.04)

- **Leitura obrigatória:** o SDD correspondente à tarefa autorizada, mais README.md, AGENTS.md, DESIGN.md e PROGRESSO.md; ADRs pertinentes ao escopo.
- **Escopo autorizado:** implemente somente a microtarefa autorizada; não avance para a seguinte sem autorização explícita.
- **Módulos alheios:** não altere módulos, arquivos ou configurações fora do escopo declarado; se a mudança for necessária, registre e solicite autorização.
- **Reutilização:** reuse componentes, tokens e utilitários existentes; não crie segunda implementação do que já existe.
- **Design tokens:** proibido duplicar tokens ou estilos fora de `packages/ui` — qualquer tela de frontend lê o DESIGN.md antes de começar (obrigatório para alterações de frontend).
- **Testes:** proibido desativar, pular ou "consertar" teste para obter aprovação; proibido ocultar erros ou suprimir warnings silenciosamente.
- **Validações reais:** execute `npm run check` (ou os comandos individuais da CI) e registre a saída real; nunca declare resultado não executado.
- **PROGRESSO.md:** atualize sempre ao concluir, com comando, resultado, arquivos, pendências e próximo ID; registre bloqueios e decisões (inclusive divergências do enunciado).
- **Skills:** use skills de forma seletiva conforme a finalidade (tabela em `docs/development/quality-gates.md` §6); não carregue skills de frontend em tarefas de infraestrutura/CI.
- **Infraestrutura:** sem Docker (padrão SIGSEAF, ADR-011 revisado); não encerre processos externos; scripts devem validar identidade de processo antes de qualquer encerramento.

## Skills utilizadas em SDD-01/01.03

- `frontend-design` — direção estética, tipografia, hierarquia visual
- `ui-ux-pro-max` — arquitetura de tokens, paletas, escalas, componentes
- `design-taste-frontend` — portal institucional (não SaaS), anti-slop, hero entrance, micro-interações
- `impeccable` — auditoria UX, hierarquia, layout, tipografia, cor, motion, acessibilidade
- `ui-styling` — shadcn/ui + Tailwind, componentes acessíveis, theming, dark mode
- `web-design-guidelines` — revisão WCAG 2.2 AA, eMAG, contrastes, teclado, leitores de tela

## Skills utilizadas em SDD-01/01.04

- `frontend-design` — direção para componentes complexos (DataTable, Calendar, File, Navigation)
- `ui-ux-pro-max` — arquitetura de componentes avançados, variantes, estados, tokens de componente
- `design-taste-frontend` — portal institucional, density, micro-interações em componentes operacionais
- `impeccable` — auditoria UX de componentes avançados, hierarquia, estados loading/empty/error, acessibilidade
- `ui-styling` — shadcn/ui + Tailwind + Radix primitives, theming, dark mode, componentes compostos
- `web-design-guidelines` — revisão WCAG 2.2 AA + eMAG para componentes complexos (tabelas, calendários, uploads)
- `frontend-react` — implementação React/TypeScript, hooks, compound components, RHF+Zod
- `backend-node` — validação server-side patterns, tipos compartilhados (para futura API)
