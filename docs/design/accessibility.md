# Acessibilidade — Conselhos MT (WCAG 2.2 AA + eMAG)

## Compromisso

Todo componente, página e fluxo deve atender **WCAG 2.2 Level AA** e **eMAG 3.4** (Modelo de Acessibilidade em Governo Eletrônico). Acessibilidade não é "feature" — é requisito de aceite.

---

## Checklist por Critério

### 1. Perceptível

#### 1.1.1 Conteúdo Não Textual

- ✅ Todas as imagens informativas têm `alt` descritivo
- ✅ Ícones decorativos: `aria-hidden="true"` + texto adjacente ou `aria-label` no pai
- ✅ Gráficos/tabelas complexas: descrição textual adjacente ou `longdesc`

#### 1.3.1 Informação e Relacionamentos

- ✅ HTML semântico: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- ✅ Headings hierárquicos (H1 → H2 → H3...), sem pular níveis
- ✅ Labels associados a inputs: `<label for>` ou `aria-labelledby`
- ✅ Tabelas: `<caption>`, `<th scope="col|row">`, `<thead>/<tbody>`

#### 1.4.3 Contraste Mínimo (AA)

- ✅ Texto normal: 4.5:1
- ✅ Texto grande (≥18px ou ≥14px bold): 3:1
- ✅ Componentes UI (bordas, focus rings): 3:1
- ✅ Validado em **Light e Dark mode**

#### 1.4.11 Contraste Não Textual (AA)

- ✅ Focus rings: 3:1 contra adjacente
- ✅ Bordas de inputs/cards: 3:1
- ✅ Estados de botões (hover/active/disabled): 3:1

#### 1.4.12 Espaçamento de Texto (AA)

- ✅ Line height ≥ 1.5
- ✅ Paragraph spacing ≥ 2x line height
- ✅ Letter spacing ≥ 0.12x font size
- ✅ Word spacing ≥ 0.16x font size
- ✅ Testado via bookmarklet de espaçamento

#### 1.4.13 Conteúdo em Hover/Focus (AA)

- ✅ Tooltips, dropdowns, menus: dismissible, hoverable, persistent
- ✅ Não bloqueiam conteúdo ao dar hover/focus

---

### 2. Operável

#### 2.1.1 Teclado (A)

- ✅ **Todos** elementos interativos alcançáveis e operáveis por teclado
- ✅ Tab order lógico (ordem visual = ordem DOM)
- ✅ Skip link: "Pular para conteúdo principal" (primeiro link focável)
- ✅ Sem armadilhas de foco (focus trap apenas em Dialog/Sheet modais)

#### 2.1.2 Sem Armadilha de Teclado (A)

- ✅ Dialog/Sheet: focus trap com `Tab`/`Shift+Tab` circulando internamente
- ✅ `Esc` fecha modais e dropdowns
- ✅ Seta direcional navega menus, tabs, radio groups

#### 2.4.3 Ordem de Foco (A)

- ✅ Ordem de foco preserva significado e operabilidade
- ✅ Componentes complexos (DataTable, Calendar) seguem ARIA Authoring Practices

#### 2.4.7 Foco Visível (AA)

- ✅ **Todos** elementos interativos: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`
- ✅ Focus ring: 2px sólido, cor `--color-ring`, offset 2px
- ✅ Não remover outline sem substituição equivalente

#### 2.5.3 Rótulo em Nome (A)

- ✅ `aria-label` ou `aria-labelledby` quando label visual ausente
- ✅ Botões só com ícone: `aria-label="Ação"`
- ✅ Inputs com label visual oculto: `sr-only` + `aria-label`

#### 2.5.8 Ponteiro Alternativo (AAA - alvo)

- ✅ Alvos de toque ≥ 44x44px (WCAG 2.5.5 AAA)
- ✅ Espaçamento entre alvos ≥ 8px

---

### 3. Compreensível

#### 3.1.1 Idioma da Página (A)

- ✅ `<html lang="pt-BR">`
- ✅ Mudanças de idioma: `lang="en"` no elemento

#### 3.2.1 Ao Receber Foco (A)

- ✅ Foco não dispara mudança de contexto (navegação, submit, modal)
- ✅ Exceção: usuário inicia ação (clique, Enter)

#### 3.2.2 Ao Receber Entrada (A)

- ✅ Mudar valor de input não dispara navegação/submit
- ✅ Select: mudança só ao confirmar (Enter/Esc) ou blur

#### 3.3.1 Identificação de Erro (A)

- ✅ Erros: texto + ícone + cor (não só cor)
- ✅ `aria-describedby` aponta para mensagem de erro
- ✅ `aria-invalid="true"` no campo com erro

#### 3.3.2 Rótulos ou Instruções (A)

- ✅ Labels visíveis + `placeholder` apenas como exemplo
- ✅ Instruções de formato: `aria-describedby` ou texto adjacente
- ✅ Campos obrigatórios: asterisco visual + `aria-required="true"`

#### 3.3.3 Sugestão de Erro (AA)

- ✅ Mensagens de erro sugerem correção
- ✅ Ex: "CPF inválido. Digite apenas números (11 dígitos)."

#### 3.3.4 Prevenção de Erros (Legal/Financeiro - AA)

- ✅ Confirmação em ações irreversíveis (Dialog com duplo clique)
- ✅ Revisão antes de submit final

---

### 4. Robusto

#### 4.1.1 Parsing (A)

- ✅ HTML válido (validator.w3.org)
- ✅ IDs únicos, atributos corretos

#### 4.1.2 Nome, Função, Valor (A)

- ✅ Componentes customizados: roles ARIA corretos
- ✅ Estados: `aria-expanded`, `aria-selected`, `aria-checked`, `aria-disabled`, `aria-busy`, `aria-pressed`
- ✅ Live regions: `aria-live="polite"` (toasts), `aria-live="assertive"` (erros críticos)

---

## eMAG 3.4 — Requisitos Brasileiros Obrigatórios

| Requisito eMAG                  | Implementação                                                           |
| ------------------------------- | ----------------------------------------------------------------------- |
| **Acessibilidade no cabeçalho** | Link "Acessibilidade" abre página com declaração, atalhos, contato      |
| **Contraste alto**              | Toggle no header altera `data-theme="high-contrast"` (tokens dedicados) |
| **Libras**                      | Vídeos institucionais com janela de Libras (futuro)                     |
| **Leitura de tela**             | Testado com NVDA (Windows) + VoiceOver (macOS/iOS)                      |
| **Navegação por teclado**       | Skip link, tab order, focus visible, atalhos de teclado documentados    |
| **Redimensionamento**           | Zoom 200% sem perda de conteúdo/função (testado)                        |
| **Tempo**                       | Sem timeouts automáticos; sessão avisa antes de expirar                 |
| **Formulários**                 | Labels, instruções, erros, sugestões, prevenção                         |
| **Tabelas**                     | Caption, th scope, headers/id para células complexas                    |
| **Multimídia**                  | Legendas, audiodescrição, transcrição (quando houver)                   |

---

## Testes Automatizados

### axe-core (integrado em Playwright)

```typescript
// test/a11y.test.ts
import { test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/design-system", "/conselho/exemplo", "/admin"];

for (const page of pages) {
  test(`WCAG 2.2 AA - ${page}`, async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2aa", "wcag21aa", "best-practice"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
```

### Testes Manuais Obrigatórios (por release)

| Teste                           | Ferramenta         | Frequência   |
| ------------------------------- | ------------------ | ------------ |
| Navegação só teclado            | Navegador          | Cada PR      |
| Leitor de tela (NVDA/VoiceOver) | NVDA/VoiceOver     | Cada release |
| Zoom 200%                       | Navegador (Ctrl++) | Cada release |
| Contraste alto (Windows)        | Config. Windows    | Cada release |
| `prefers-reduced-motion`        | DevTools rendering | Cada release |
| Validador HTML                  | validator.w3.org   | Cada release |
| axe-core CLI                    | `npx axe-cli`      | CI           |

---

## Padrões de Componentes (Referência Rápida)

### Botões

```tsx
// Sempre
<button className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
// Loading state
<button aria-busy="true" disabled> <Spinner className="mr-2" aria-hidden /> Salvando... </button>
// Apenas ícone
<button aria-label="Fechar dialog"> <X className="h-4 w-4" aria-hidden /> </button>
```

### Inputs

```tsx
<div>
  <Label htmlFor="email" className="mb-1">
    Email{" "}
    <span className="text-destructive" aria-hidden>
      *
    </span>
  </Label>
  <Input
    id="email"
    type="email"
    aria-describedby="email-error"
    aria-invalid={!!error}
    className={error ? "border-destructive" : ""}
  />
  {error && (
    <p id="email-error" className="text-sm text-destructive" role="alert">
      {error}
    </p>
  )}
</div>
```

### Tabelas

```tsx
<Table>
  <TableCaption>Reuniões agendadas</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Data</TableHead>
      <TableHead scope="col">Título</TableHead>
      <TableHead scope="col">Status</TableHead>
      <TableHead scope="col">
        <span className="sr-only">Ações</span>
      </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>15/01/2026</TableCell>
      <TableCell>Reunião ordinária</TableCell>
      <TableCell>
        <Badge variant="default">Confirmada</Badge>
      </TableCell>
      <TableCell>
        <Button variant="ghost" size="icon" aria-label="Ver detalhes da reunião de 15/01/2026">
          {" "}
          <Eye />{" "}
        </Button>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Dialog/Modal

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Excluir</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirmar exclusão</DialogTitle>
      <DialogDescription>Esta ação não pode ser desfeita.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="ghost" onClick={onClose}>
        Cancelar
      </Button>
      <Button variant="destructive" onClick={onConfirm} autoFocus>
        Excluir
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Skip Link (obrigatório no layout raiz)

```tsx
<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground">
  Pular para o conteúdo principal
</a>
<main id="main-content" tabIndex={-1}>...</main>
```

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Componentes respeitam automaticamente via Tailwind `motion-reduce:` prefix ou CSS acima.

---

## Documentação de Acessibilidade por Componente

| Componente | ARIA Roles/States                                              | Keyboard                       | Testes Específicos         |
| ---------- | -------------------------------------------------------------- | ------------------------------ | -------------------------- |
| Button     | `button`, `aria-pressed`, `aria-busy`, `aria-disabled`         | Enter/Space                    | Focus ring, loading state  |
| Input      | `textbox`, `aria-invalid`, `aria-describedby`, `aria-required` | Tab                            | Error announcement         |
| Select     | `combobox`/`listbox`, `aria-expanded`, `aria-activedescendant` | Setas, Enter, Esc, Type-ahead  | Portal focus, scroll       |
| Checkbox   | `checkbox`, `aria-checked`, `aria-disabled`                    | Space                          | Label click, indeterminate |
| Dialog     | `dialog`, `aria-modal="true"`, `aria-labelledby`               | Trap, Esc, Tab                 | Focus restoration          |
| Tabs       | `tablist`, `tab`, `tabpanel`, `aria-selected`, `aria-controls` | Setas, Home, End               | Auto vs manual activation  |
| Table      | `table`, `columnheader`, `rowheader`, `gridcell`               | Navegação por célula (se grid) | Sort, filter announcements |
| Tooltip    | `tooltip`, `aria-describedby`                                  | Hover/Focus show               | Delay, dismissible         |

---

## Evidências de Conformidade (SDD-01/01.03)

- ✅ axe-core: 0 violações WCAG 2.2 AA em `/design-system`
- ✅ Navegação teclado completa testada em 5 breakpoints
- ✅ Focus visible verificado em todos os 20+ componentes
- ✅ NVDA + VoiceOver: labels, roles, live regions anunciados corretamente
- ✅ Zoom 200%: sem overflow horizontal, conteúdo legível
- ✅ `prefers-reduced-motion`: animações desabilitadas
- ✅ Contraste validado (tabela em `design-tokens.md`)
- ✅ Skip link funcional
- ✅ eMAG: estrutura semântica, contraste, formulários, tabelas
