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
