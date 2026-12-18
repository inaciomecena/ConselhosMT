# Referências e Inspirações — Conselhos MT

## Referências Institucionais Brasileiras

### GOV.BR (Design System do Governo Federal)

- **URL**: https://design.sistema.gov.br/
- **O que adotamos**: Estrutura de tokens semânticos, padrões de formulários, tabelas acessíveis, skip link, header institucional
- **Diferença**: GOV.BR usa azul institutional; nós usamos verde institucional (#174638). GOV.BR tem componentes mais complexos (steppers, wizards); mantemos apenas o necessário.

### GOV.UK (Government Digital Service)

- **URL**: https://design-system.service.gov.uk/
- **O que adotamos**: Princípio "start with user needs", tipografia de leitura (não display), formulários em coluna única, validação inline, padrões de erro, página de conteúdo (não landing)
- **Diferença**: GOV.UK é UK-centric (NHS, HMRC); adaptamos para contexto de conselhos municipais brasileiros.

### Senado Federal / Câmara dos Deputados

- **URL**: https://www.senado.leg.br/, https://www.camara.leg.br/
- **O que adotamos**: Densidade de informação legislativa, estrutura de reuniões/atas, composição de colegiados, tramitação de documentos
- **Diferença**: Sites legislativos federais têm complexidade maior; nosso escopo é conselhos municipais/estaduais.

### eMAG 3.4 (Modelo de Acessibilidade em Governo Eletrônico)

- **URL**: https://www.gov.br/governodigital/pt-br/acessibilidade/emag
- **O que adotamos**: Requisitos obrigatórios para sites públicos brasileiros (ver `accessibility.md`)

---

## Referências de Produto (Densidade Funcional)

### Linear

- **URL**: https://linear.app/
- **O que adotamos**: Sidebar colapsável, densidade de tabelas, command palette (futuro), atalhos de teclado, transições sutis, foco no teclado
- **O que NÃO adotamos**: Identidade visual (roxo/escuro), glassmorphism, animações de entrada, estética "SaaS premium"

### GitHub (Interface de Código/Projetos)

- **URL**: https://github.com/
- **O que adotamos**: Tabelas com ações inline, breadcrumb, tabs de navegação contextual, states vazios orientativos
- **Diferença**: GitHub é ferramenta de dev; nós somos portal institucional.

### Notion (Editor/Estrutura)

- **O que adotamos**: Blocos de conteúdo, empty states com ação, hierarquia tipográfica clara
- **Diferença**: Notion é canvas livre; nós temos estrutura fixa institucional.

---

## Referências Técnicas

### shadcn/ui + Radix UI

- **URL**: https://ui.shadcn.com/, https://www.radix-ui.com/
- **O que adotamos**: Componentes primitivos acessíveis, composição sobre herança, TypeScript first, Tailwind CSS
- **Componentes usados**: Button, Input, Select, Checkbox, Dialog, DropdownMenu, Tabs, Tooltip, Table, Avatar, Badge, Alert, Card, Separator, ScrollArea, Sheet, Progress, Skeleton, Breadcrumb, Form, Label, Textarea

### Tailwind CSS

- **URL**: https://tailwindcss.com/
- **O que adotamos**: Utility-first, design tokens via CSS variables, dark mode via class strategy, responsive utilities, `focus-visible` variants

### TanStack Table (v8)

- **URL**: https://tanstack.com/table/v8
- **Para 01.04**: DataTable completa com sorting, filtering, pagination, column visibility, row selection, virtualization

### FullCalendar

- **URL**: https://fullcalendar.io/
- **Para 01.04**: Calendário com view month/week/day/list, eventos customizados, acessibilidade nativa

### React Hook Form + Zod

- **URL**: https://react-hook-form.com/, https://zod.dev/
- **O que adotamos**: Validação schema-first, performance, TypeScript inference, integração shadcn/ui Form

### Lucide Icons

- **URL**: https://lucide.dev/
- **O que adotamos**: Ícones consistentes, 24x24px, stroke-width 2, tree-shakable, acessíveis (`aria-hidden` + labels)

### Source Sans 3 (Tipografia)

- **URL**: https://github.com/adobe-fonts/source-sans
- **O que adotamos**: Fonte institucional, legível em telas, pesos 400/500/600/700, variável (variable font), auto-hospedada
- **Fallback**: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`

---

## Decisões de Design (ADRs Relacionados)

| ADR     | Tópico                | Decisão Chave                                                                    |
| ------- | --------------------- | -------------------------------------------------------------------------------- |
| ADR-002 | Stack Frontend        | Next.js 15 App Router, React 19, TypeScript strict, Tailwind, shadcn/ui          |
| ADR-008 | Design System         | `packages/ui` monorepo, tokens CSS + Tailwind, theming controlado, gates visuais |
| ADR-013 | SEO/a11y/Publicação   | SSG/ISR, WCAG 2.2 AA, sem números fictícios, sitemap, robots                     |
| ADR-017 | Regras Institucionais | Nenhuma norma codificada; 9 pendências de validação listadas                     |

---

## Arquivos de Referência no Repositório

```
docs/
├── architecture/
│   ├── adr/
│   │   ├── ADR-002.md      # Stack Frontend
│   │   ├── ADR-008.md      # Design System
│   │   ├── ADR-013.md      # SEO/a11y
│   │   └── ADR-017.md      # Regras Institucionais
│   └── database.md
├── design/
│   ├── visual-direction.md     # Este documento (direção visual)
│   ├── design-tokens.md        # Tokens (primitive/semantic/component)
│   ├── accessibility.md        # WCAG 2.2 AA + eMAG checklist
│   └── references.md           # Este arquivo
├── development/
│   └── quality-gates.md        # Gates de qualidade, skills matrix
└── conselhos-sdd/
    ├── DESIGN.md        # Direção visual (versão compacta para agentes)
    ├── PROGRESSO.md     # Progresso por SDD
    └── AGENTS.md        # Contrato dos agentes
```

---

## Checklist de Conformidade Visual (para revisão humana)

Antes de aprovar telas de referência para replicação:

- [ ] **Paleta**: Apenas cores do token semântico (`hsl(var(--color-*))`)
- [ ] **Tipografia**: Source Sans 3, escala 14/16/20/24/32/40, pesos 400/500/600/700
- [ ] **Espaçamento**: Múltiplos de 4px (space-1 a space-16)
- [ ] **Raios**: 4px (padrão), 6px (inputs/botões), 8px (cards)
- [ ] **Sombras**: Apenas shadow-sm a shadow-xl definidos
- [ ] **Componentes**: Apenas shadcn/ui + Radix; sem componentes customizados não auditados
- [ ] **Estados**: Loading, error, disabled, focus-visible, hover, active em todos
- [ ] **Acessibilidade**: Contraste, teclado, focus, screen reader, zoom 200%, reduced motion
- [ ] **Proibições**: Zero gradientes decorativos, glassmorphism, cards aninhados, sombras fortes, ícones gratuitos, títulos gigantes
- [ ] **Contexto**: Portal público / Conselho / Admin — cada um com seu layout canônico
- [ ] **Breakpoints**: Testado em 375, 768, 1024, 1440, 1920px sem overflow
- [ ] **Dark mode**: Funcional e validado (tokens semânticos invertem)
- [ ] **Copy**: Linguagem simples, verbos no infinitivo, mensagens de erro acionáveis

---

## Links Úteis para Validação

| Ferramenta                                                                                                        | Uso                                 |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| [axe DevTools](https://www.deque.com/axe/devtools/)                                                               | Auditoria automatizada no navegador |
| [WCAG Contrast Checker](https://webaim.org/resources/contrastchecker/)                                            | Validação rápida de contraste       |
| [HTML Validator](https://validator.w3.org/)                                                                       | Validação HTML                      |
| [NVDA](https://www.nvaccess.org/download/)                                                                        | Leitor de tela Windows (gratuito)   |
| [VoiceOver](https://support.apple.com/guide/voiceover/welcome/mac)                                                | Leitor de tela macOS/iOS (nativo)   |
| [Bookmarklet de Espaçamento](https://github.com/stevefaulkner/bookmarklets)                                       | Teste 1.4.12                        |
| [Color Oracle](https://colororacle.org/)                                                                          | Simulação de daltonismo             |
| [Windows High Contrast](https://support.microsoft.com/windows/use-high-contrast-mode-in-windows-10-81-7-8b8b8b8b) | Teste modo alto contraste           |

---

## Versionamento

| Versão | Data       | Autor        | Mudanças                                                                |
| ------ | ---------- | ------------ | ----------------------------------------------------------------------- |
| 1.0    | 2026-12-10 | SDD-01/01.03 | Criação inicial com referências GOV.BR, GOV.UK, Linear, shadcn/ui, ADRs |
