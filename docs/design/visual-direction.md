# Direção Visual — Conselhos MT

## Princípio Central

Portal editorial institucional, **não landing page SaaS**. A estética deve transmitir autoridade, transparência e acessibilidade — referências: **GOV.BR**, **GOV.UK**, **Senado Federal**. Área administrativa adota densidade funcional inspirada no **Linear**, sem copiar sua identidade visual.

## O que Evitar (Proibições Explícitas)

| Proibido                                    | Justificativa                                 |
| ------------------------------------------- | --------------------------------------------- |
| Gradientes decorativos                      | Ruído visual, não institucional               |
| Glassmorphism / backdrop-blur               | Acessibilidade (contraste, legibilidade)      |
| Excesso de cards / badges / ícones          | Densidade falsa, distrai do conteúdo          |
| Títulos gigantes (display-1+ em todo lugar) | Hierarquia quebrada, aparência de marketing   |
| Sombras fortes (elevation > 2)              | Não combina com identidade sóbria             |
| Cards aninhados                             | Complexidade desnecessária, problemas de foco |
| Animações excessivas / decorativas          | Distração, viola `prefers-reduced-motion`     |
| Cores como único indicador de estado        | Falha WCAG 1.4.1 (Use of Color)               |

## Três Contextos de UI

### 1. Portal Público (`/`)

- Cabeçalho institucional com brasão + identificação
- Navegação principal acessível (mega-menu opcional)
- Hero sóbrio: título, descrição concisa, CTA primário único
- Próxima reunião em destaque (card simples)
- Agenda em lista cronológica (não calendário visual)
- Documentos recentes (tabela ou lista)
- Composição do conselho (grid de avatars + nome/cargo)
- Diretório municipal (busca + filtros)
- Rodapé completo (links institucionais, acessibilidade, LGPD)

### 2. Portal do Conselho (`/conselho/[slug]`)

- Header com identificação do conselho + seletor (se multi)
- Navegação contextual (tabs ou sidebar colapsável)
- Mesmo padrão de conteúdo do portal público, filtrado
- Ações de membro (convites, documentos internos)

### 3. Área Administrativa (`/admin`)

- Sidebar compacta fixa (280px expandida, 72px colapsada)
- Seletor de conselho no topo (combobox com busca)
- Breadcrumb obrigatório em toda tela
- Título da página + ação primária alinhados à direita
- Tabelas densas com filtros colapsáveis (TanStack Table)
- Formulários em coluna única, labels acima dos campos
- Calendário com **alternativa em lista** (obrigatório)
- Confirmações em Dialog (não toast), ações destrutivas com duplo clique

## Hierarquia Visual

1. **Institucional** — Brasão, nome do conselho, identidade visual oficial
2. **Navegação** — Primária (header), contextual (tabs/sidebar), breadcrumb
3. **Conteúdo Principal** — Título da página (H1), descrição, CTA primário
4. **Conteúdo Secundário** — Cards de destaque, tabelas, listas
5. **Metadados** — Atualização, autor, status, tags
6. **Rodapé** — Links legais, acessibilidade, contato

## Tom de Voz (Copy)

- **Objetivo, impessoal, transparente** — linguagem simples (Plain Portuguese)
- **Sem jargão técnico** desnecessário
- **Verbo no infinitivo** para ações: "Visualizar ata", "Baixar documento"
- **Mensagens de erro**: o que aconteceu + o que fazer (ex: "Não foi possível salvar. Verifique os campos destacados e tente novamente.")
- **Estados vazios**: ilustração sóbria + texto orientativo + ação (ex: "Nenhuma reunião agendada. [Agendar reunião]")

## Imagens e Ilustrações

- **Fotografias reais** do conselho, reuniões, instalações (licenciadas)
- **Sem ilustrações genéricas** (undraw, abstract, 3D)
- **Placeholder**: skeleton loader ou área cinza neutra (#D9E0DB) com label
- **Hero**: apenas se houver fotografia institucional de qualidade; caso contrário, tipografia + cor institucional

## Responsividade

| Breakpoint | Comportamento                                                                        |
| ---------- | ------------------------------------------------------------------------------------ |
| ≤ 375px    | Stack total, sidebar vira Sheet (drawer), tabelas com scroll horizontal ou card view |
| 768px      | Sidebar colapsável, grid 2 colunas onde couber                                       |
| 1024px     | Sidebar expandida padrão, layout padrão                                              |
| 1440px     | Container max-width 1200px (público) / 1400px (admin)                                |
| 1920px     | Mesmo container, mais whitespace lateral                                             |

## Dark Mode

- Suporte via `[data-theme="dark"]` no `<html>`
- Tokens semânticos invertem automaticamente (HSL)
- **Não** criar variantes manuais por componente
- Respeita `prefers-color-scheme` como default; usuário pode forçar via toggle
- Validar contraste em **ambos** os modos
