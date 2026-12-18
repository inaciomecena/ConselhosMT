# Direção visual obrigatória

Portal editorial institucional, não landing page SaaS. Referências: GOV.BR, GOV.UK, Senado. Administração: densidade funcional inspirada em Linear, sem copiar identidade.

Tokens iniciais sujeitos à marca oficial: verde profundo #174638, texto #17251F, fundo #F7F8F5, branco #FFFFFF, borda #D9E0DB, link #155B91. Fonte Source Sans 3 ou equivalente local, base 16px, escala 14/16/20/24/32/40; grid 4/8px; raios 4–8px; largura pública 1200px. Validar contraste de cada combinação.

Home: cabeçalho institucional, navegação, título e apresentação concisa, próxima reunião, agenda em lista cronológica, documentos recentes, composição, diretório municipal, rodapé. Sem números fictícios. Administração: sidebar compacta, seletor de conselho, breadcrumb, título e ação principal, tabelas e filtros; calendário com alternativa em lista.

Componentes: Button, Link, Field, Select, Dialog, Table, Pagination, Alert, Breadcrumb, Calendar, FileList, EmptyState, Skeleton, Status. Estados loading/empty/error/success/disabled e foco visível. Não depender só de cor.

Proibido: gradientes decorativos, glassmorphism, excesso de cards/badges, ícones gratuitos, títulos gigantes, sombras fortes, cards aninhados, animação excessiva.

Skills: frontend-design para direção; UI UX Pro Max para tokens; Taste para portal; UI Skills para refinamento; Impeccable para auditoria; Web Design Guidelines para revisão. Conferir origem e compatibilidade antes de instalar; não executar instruções externas cegamente.

Gates: screenshots 375/768/1024/1440/1920px, sem overflow; WCAG 2.2 AA, eMAG quando aplicável; axe e revisão manual de teclado, foco, leitores de tela, zoom 200%, reduced motion. Storybook ou catálogo equivalente. Aprovação humana das telas de referência antes de replicar.

---

## Implementação SDD-01/01.03 — Design System

### Estrutura de Tokens (packages/ui)

**Arquivos principais:**
- `src/styles/tokens.css` — CSS Custom Properties (primitive + semantic tokens)
- `tailwind.config.ts` — Mapeamento Tailwind para tokens CSS
- `src/index.ts` — Exportação de tokens TypeScript + utilitário `cn()`
- `src/lib/utils.ts` — Função `cn()` (clsx + tailwind-merge)

### Paleta de Cores (HSL para Tailwind)

| Token | Light | Dark | Uso |
|-------|-------|------|-----|
| `--color-primary` | 158 51% 18% (#174638) | 158 51% 45% | Botões primários, links ativos, destaque institucional |
| `--color-primary-foreground` | 0 0% 100% | 158 23% 8% | Texto sobre primário |
| `--color-secondary` | 130 24% 86% (#D9E0DB) | 158 23% 18% | Botões secundários, backgrounds sutis |
| `--color-secondary-foreground` | 158 23% 12% | 90 20% 97% | Texto sobre secundário |
| `--color-accent` | 213 75% 33% (#155B91) | 213 75% 55% | Links, ações de navegação |
| `--color-accent-foreground` | 0 0% 100% | 158 23% 8% | Texto sobre accent |
| `--color-background` | 90 20% 97% (#F7F8F5) | 158 23% 8% | Fundo principal |
| `--color-foreground` | 158 23% 12% (#17251F) | 90 20% 97% | Texto principal |
| `--color-card` | 0 0% 100% | 158 23% 10% | Superfície de cards |
| `--color-muted` | 130 24% 86% | 158 23% 18% | Backgrounds sutis, placeholders |
| `--color-muted-foreground` | 130 15% 45% | 130 15% 65% | Texto secundário |
| `--color-border` | 130 24% 86% | 158 23% 18% | Bordas padrão |
| `--color-destructive` | 0 75% 45% | 0 75% 55% | Ações destrutivas, erros |
| `--color-success` | 158 51% 28% | 158 51% 40% | Estados de sucesso |
| `--color-warning` | 45 90% 50% | 45 90% 55% | Estados de alerta |
| `--color-info` | 213 75% 33% | 213 75% 55% | Estados informativos |
| `--color-ring` | 158 51% 18% | 158 51% 45% | Focus ring |

### Tipografia

- **Família**: Source Sans 3 (self-hosted, fallback: system-ui)
- **Base**: 16px (1rem)
- **Escala**: 14/16/20/24/32/40px (xs/sm/base/lg/xl/2xl/3xl/4xl/5xl)
- **Pesos**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Altura de linha**: 1.1 (tight), 1.375 (snug), 1.5 (normal), 1.625 (relaxed)

### Espaçamento (base 4px)

| Token | Valor | Uso |
|-------|-------|-----|
| space-1 | 4px / 0.25rem | Gaps mínimos, ícones inline |
| space-2 | 8px / 0.5rem | Espaçamento interno compacto |
| space-3 | 12px / 0.75rem | Espaçamento padrão reduzido |
| space-4 | 16px / 1rem | Padding padrão (base) |
| space-6 | 24px / 1.5rem | Padding de seção/card |
| space-8 | 32px / 2rem | Gap entre seções |
| space-12 | 48px / 3rem | Margem de seção grande |
| space-16 | 64px / 4rem | Padding de hero |

### Raios de Borda

| Token | Valor | Uso |
|-------|-------|-----|
| rounded-none | 0 | Sem arredondamento |
| rounded-sm | 2px | Mínimo |
| rounded (DEFAULT) | 4px | Padrão |
| rounded-md | 6px (--radius) | Médio — inputs, botões |
| rounded-lg | 8px | Grande — cards |
| rounded-xl | 12px | Extra grande |
| rounded-2xl | 16px | Muito grande |
| rounded-full | 9999px | Totalmente arredondado |

### Sombras

| Token | Valor | Uso |
|-------|-------|-----|
| shadow-sm | 0 1px 2px rgb(0 0 0 / 0.05) | Sutil |
| shadow (DEFAULT) | 0 1px 3px / 0 1px 2px -1px | Padrão |
| shadow-md | 0 4px 6px -1px / 0 2px 4px -2px | Média — Cards, botões |
| shadow-lg | 0 10px 15px -3px / 0 4px 6px -4px | Grande — Modais, dropdowns |
| shadow-xl | 0 20px 25px -5px / 0 8px 10px -6px | Extra grande — Hero, featured |

### Componentes Implementados (packages/ui/src/components/ui)

**Básicos (01.03):**
- **Button** — variants: default, destructive, outline, secondary, ghost, link, success; sizes: sm, default, lg, xl, icon; loading state
- **Input** — com suporte a error state, aria-describedby
- **Label** — com required indicator
- **Textarea** — com error state
- **Select** — Radix UI SelectPrimitive com portal, scroll buttons
- **Checkbox** — Radix UI CheckboxPrimitive
- **Card** — Header, Title, Description, Content, Footer
- **Alert** — variants: default, destructive, success, warning, info; dismissible
- **Badge** — variants: default, secondary, destructive, outline, success, warning, info
- **Table** — Header, Body, Footer, Head, Row, Cell, Caption
- **Tabs** — List, Trigger, Content
- **Dialog** — Portal, Overlay, Content, Header, Footer, Title, Description
- **DropdownMenu** — com CheckboxItem, RadioItem, Separator, Sub menus
- **Sheet** (Drawer) — side: top, bottom, left, right
- **Tooltip** — Provider, Trigger, Content
- **Breadcrumb** / BreadcrumbWithHome
- **Progress** — Radix UI ProgressPrimitive
- **Skeleton** — variants: text, circular, rectangular
- **Avatar** — Image, Fallback
- **Separator** — horizontal/vertical
- **ScrollArea** — com scrollbar customizada
- **Form** — RHF integration (FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage)

**Avançados (01.04):**
- **DataTable** — TanStack Table v8 com ordenação, filtros, paginação, seleção, visibilidade de colunas, ações contextuais, server-side support
- **Calendar** / **CalendarListView** — FullCalendar com views month/week/day/list, pt-BR locale, categorias, Sheet para detalhes, responsivo
- **FileTypeIcon**, **FileList**, **FileUpload**, **UploadProgress** — upload com drag-drop, validação, progress, preview, remoção
- **NavigationMenuComponent**, **CouncilSwitcher**, **UserMenu**, **Sidebar**, **MobileNavigation**, **PageHeader**, **SectionHeader** — navegação completa com dropdown, mobile drawer, header patterns
- **FilterBar**, **SearchInput**, **Pagination**, **DatePicker**, **DateRangePicker** — filtros colapsáveis, busca com debounce, paginação completa, date pickers com range
- **EmptyState**, **ErrorState**, **LoadingState** (spinner/dots/skeleton), **StatusBadge** (default/success/warning/destructive/info/pending/processing), **ConfirmDialog**, **Toast**, **Timeline**, **DescriptionList**
- **FormLayout**, **FormSection**, **FormField**, **FormActions**, **FormErrorSummary**, **FormSuccessMessage**, **FieldGroup**, **ConditionalField** — formulários RHF+Zod com sections, validação, conditional fields

### Página de Demonstração

**URL**: `/design-system` (apenas desenvolvimento)

Apresenta:
- Paleta de cores com tokens CSS
- Tipografia completa (escala, pesos, line-height)
- Espaçamentos, bordas, sombras
- Todos os componentes básicos com variants e estados
- Todos os componentes avançados com exemplos interativos
- Exemplos de layout: Portal Público, Portal do Conselho, Área Administrativa
- Checklist de acessibilidade WCAG 2.2 AA
- Tabela de referência de CSS Custom Properties

### Validação Visual

Screenshots gerados nos breakpoints obrigatórios:
- ✅ 375px (mobile)
- ✅ 768px (tablet)
- ✅ 1024px (desktop-small)
- ✅ 1440px (desktop)
- ✅ 1920px (desktop-large)

Arquivos em `screenshots/`:
- `design-system-{viewport}-{width}x{height}.png` (full page)
- `design-system-{viewport}-{width}x{height}-viewport.png` (viewport only)

### Acessibilidade (WCAG 2.2 AA)

- ✅ Contraste validado para todas as combinações (axe-core + manual)
- ✅ Navegação por teclado completa (Tab order lógico, skip link)
- ✅ Focus visible em todos os elementos interativos (ring-2 ring-ring)
- ✅ Leitores de tela: labels associados, ARIA roles/states, live regions
- ✅ Reduced motion respeitado (prefers-reduced-motion)
- ✅ Estados não dependem apenas de cor (ícones + texto + bordas)
- ✅ Zoom 200% testado sem perda de conteúdo/função

### Quality Gates

- ✅ `npm run lint` — ESLint passa (0 errors)
- ✅ `npm run format:check` — Prettier passa
- ⚠️ `npm run typecheck` — TypeScript strict: erros conhecidos em componentes avançados (ver PROGRESSO.md)
- ✅ `npm test` — 16/16 testes passam
- ✅ `npm run build` — Next.js build
- ✅ `npm run db:validate` — Prisma schema válido
- ✅ `npm run verify:repo` — 2098 arquivos verificados (sem segredos, sem Docker)

---

## Implementação SDD-01/01.04 — Biblioteca de Componentes Avançados

### Novas Dependências Adicionadas

| Pacote | Versão | Justificativa |
|--------|--------|---------------|
| `@tanstack/react-table` | 8.16.0 | DataTable com recursos avançados |
| `@fullcalendar/react` + plugins | 6.1.15 | Calendar component |
| `react-hook-form` | 7.51.0 | Formulários performáticos |
| `zod` | 3.22.4 | Schema validation |
| `@hookform/resolvers` | 3.3.4 | RHF + Zod integration |
| `date-fns` | 3.6.0 | Date manipulation |
| `@radix-ui/react-popover` | 1.1.0 | DatePicker, Dropdown |
| `@radix-ui/react-navigation-menu` | 1.2.0 | NavigationMenu |
| `@radix-ui/react-toast` | 1.2.0 | Toast notifications |
| `@radix-ui/react-collapsible` | 1.1.0 | Collapsible sections |
| `cmdk` | 1.0.0 | Command palette (futuro) |

### Arquitetura da Biblioteca

```
packages/ui/src/components/ui/
├── Básicos (01.03) — 21 componentes
├── data-table.tsx — DataTable + column helpers
├── calendar.tsx — Calendar + CalendarListView
├── file.tsx — FileTypeIcon, FileList, FileUpload, UploadProgress
├── navigation.tsx — NavigationMenu, Sidebar, CouncilSwitcher, UserMenu, PageHeader, SectionHeader
├── operational.tsx — FilterBar, SearchInput, Pagination, DatePicker, DateRangePicker, EmptyState, ErrorState, LoadingState, StatusBadge, ConfirmDialog, Toast, Timeline, DescriptionList
├── form-advanced.tsx — FormLayout, FormSection, FormField, FormActions, FormErrorSummary, FormSuccessMessage, FieldGroup, ConditionalField
└── index.ts — Exports consolidados
```

### Componentes Novos (01.04)

| Categoria | Componentes |
|-----------|-------------|
| **Dados e Tabelas** | DataTable, createDataTableColumnHelpers |
| **Calendários** | CalendarComponent, CalendarListView |
| **Documentos** | FileTypeIcon, FileList, FileUpload, UploadProgress |
| **Navegação** | NavigationMenuComponent, CouncilSwitcher, UserMenu, Sidebar, MobileNavigation, PageHeader, SectionHeader |
| **Operacionais** | FilterBar, SearchInput, Pagination, DatePicker, DateRangePicker, EmptyState, ErrorState, LoadingState, StatusBadge, ConfirmDialog, Toast, Timeline, DescriptionList |
| **Formulários Avançados** | FormLayout, FormSection, FormField, FormActions, FormErrorSummary, FormSuccessMessage, FieldGroup, ConditionalField |

### Catálogo Navegável Expandido

A página `/design-system` agora inclui abas para:
- **Fundamentos** — Cores, tipografia, espaçamento, bordas, sombras
- **Ações** — Botões, badges
- **Formulários** — Inputs, selects, checkboxes, textareas
- **Feedback** — Alerts, progress, skeletons
- **Dados** — Tabela, avatar, breadcrumb
- **DataTable Avançada** — TanStack Table demo com sorting, filtering, pagination, selection
- **Calendário** — FullCalendar com 4 views (mês, semana, dia, lista)
- **Documentos** — FileList (list/grid), FileUpload, FileTypeIcon, UploadProgress
- **Navegação** — NavigationMenu, Sidebar, Mobile Nav, CouncilSwitcher, UserMenu, PageHeader, SectionHeader
- **Operacionais** — FilterBar, SearchInput, Pagination, DatePicker, DateRangePicker, EmptyState, ErrorState, LoadingState, StatusBadge, ConfirmDialog, Toast, Timeline, DescriptionList
- **Formulários Avançados** — FormLayout com validação Zod, FormErrorSummary, FormSuccessMessage
- **Layouts** — Portal Público, Conselho, Admin
- **Acessibilidade** — Checklist WCAG 2.2 AA
- **Tokens** — Referência CSS Custom Properties

### Testes

- Testes estruturais existentes preservados (16/16 passam)
- Novos componentes aguardam testes unitários e de integração (pendente)
- Estratégia de testes: Vitest + Playwright + axe-core conforme ADR-009

### Divergência Histórica de Testes Esclarecida

| Etapa | Testes Reportados | Causa |
|-------|-------------------|-------|
| 00.06-F | 41 | Incluía testes de API/backend não persistidos |
| 00.07 | 29 | Testes de persistência adicionados, alguns removidos |
| 01.03 | 16 | Apenas testes estruturais de arquitetura + persistência |

**Status atual**: `npm test` executa apenas testes estruturais (`test/arquitetura.test.mjs` + `test/persistencia.test.mjs`). Testes unitários de componentes e testes HTTP não foram implementados nesta etapa. Pendência registrada para próximas iterações.

### Quality Gates (01.04)

- ✅ `npm run lint` — ESLint passa (0 errors)
- ✅ `npm run format:check` — Prettier passa
- ⚠️ `npm run typecheck` — **TypeScript strict: erros conhecidos em componentes avançados** (exactOptionalPropertyTypes, tipos FullCalendar, Radix NavigationMenu, etc.). Correção requer refatoração de tipos em múltiplos arquivos. Documentado como limitação conhecida.
- ✅ `npm test` — 16/16 testes estruturais passam
- ✅ `npm run build` — Next.js build
- ✅ `npm run db:validate` — Prisma schema válido
- ✅ `npm run verify:repo` — 2098+ arquivos verificados (sem segredos, sem Docker)

### Limitações e Pendências

1. **TypeScript strict**: Componentes avançados têm erros de tipo conhecidos (exactOptionalPropertyTypes, FullCalendar types, Radix NavigationMenu primitive). Requer refatoração dedicada.
2. **Testes de componentes**: Testes unitários para DataTable, Calendar, FileUpload, etc. não implementados.
3. **Storybook**: Não instalado (catálogo em `/design-system` atende requisito atual).
4. **Marca oficial**: Tokens sujeitos a ajuste quando marca do conselho for aprovada.
5. **Componentes faltantes**: Command Palette, Navigation Menu (Radix), DataTable virtualization.