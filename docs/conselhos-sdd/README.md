# Conselhos MT — especificação mestre

Plataforma única multi-tenant para CEDRS e conselhos municipais, extensível a outros tipos de conselho. Portal público, área do membro e administração contextual. CEDRS é piloto, não uma exceção codificada.

Stack proposta (ADR a validar): Next.js/React/TypeScript, Tailwind e shadcn/ui, NestJS, Prisma/MySQL, armazenamento S3 compatível; Redis/BullMQ somente quando houver necessidade de fila. Monorepo apps/web, apps/api, packages/ui. Se já houver código, auditar e preservar stack adequada. Meet por URL cadastrada, sem integração obrigatória.

## Regras transversais
- Cada recurso privado pertence a um conselho; autorização no servidor por vínculo e permissão, nunca pelo ID enviado isoladamente. Administração global separada da administração estadual e municipal.
- Estados de adesão: rascunho, submetido, em análise, ajuste solicitado, aprovado, rejeitado, suspenso. Publicação: rascunho, revisão, publicado, arquivado. Reunião: rascunho, convocada, realizada, cancelada, encerrada. Transições validadas no servidor e auditadas.
- Perfis: administrador global, gestor estadual, gestor municipal, secretaria executiva, presidente, membro, editor e visitante; permissões granulares, não apenas nomes de cargos.
- Regras regimentais, composição, quórum, prazos, transparência e retenção precisam de validação institucional antes da produção. Não presumir normas do CEDRS.
- Dados de demonstração exclusivamente fictícios; nenhum segredo no repositório.

## Entidades principais
Conselho, Município, Usuário, Vínculo, Papel, Permissão, SolicitaçãoAdesão, EntidadeRepresentada, Mandato, Reunião, Pauta, Convocação, Presença, Deliberação, Voto, Documento, VersãoDocumento, Publicação, Notificação, EventoAuditoria. IDs opacos, timestamps UTC, chaves e índices por conselho; exclusão lógica quando pertinente.

## Rotas propostas
/; /conselhos; /conselhos/[slug]; /conselhos/[slug]/agenda; /documentos; /composicao (subrotas do conselho); /entrar; /adesao; /app/[slug]/agenda, /membros, /documentos, /reunioes, /configuracoes; /gestao-estadual; /admin-global.

## Ordem
- SDD-00: Fundação e arquitetura
- SDD-01: Design system e frontend
- SDD-02: Identidade e autorização
- SDD-03: Conselhos e adesão municipal
- SDD-04: Portal público
- SDD-05: Membros e mandatos
- SDD-06: Agenda e reuniões
- SDD-07: Documentos e transparência
- SDD-08: Área do conselheiro
- SDD-09: Sessões, presença e deliberações
- SDD-10: Comunicação e publicação
- SDD-11: Painel estadual e indicadores
- SDD-12: Segurança, LGPD e auditoria
- SDD-13: Homologação e implantação

MVP: 00–08 e controles de segurança do 12 desde o início; 09–11 expansão; 13 homologação. Nenhuma publicação real antes dos gates de segurança.
