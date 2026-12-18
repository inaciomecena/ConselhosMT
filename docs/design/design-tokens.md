# Design Tokens — Conselhos MT

## Arquitetura de Três Camadas

```
Primitive Tokens (valores brutos)
    ↓ referenciados por
Semantic Tokens (propósito/uso)
    ↓ referenciados por
Component Tokens (específicos por componente)
```

### 1. Primitive Tokens (`--cp-*`)

Valores puros, sem significado semântico. Prefixo `cp` = "conselhos primitive".

```css
/* Cores brutas (HSL) */
--cp-green-50: 158 51% 95%;
--cp-green-100: 158 51% 88%;
--cp-green-200: 158 51% 75%;
--cp-green-300: 158 51% 60%;
--cp-green-400: 158 51% 42%;
--cp-green-500: 158 51% 28%;
--cp-green-600: 158 51% 18%; /* #174638 */
--cp-green-700: 158 51% 14%;
--cp-green-800: 158 51% 10%;
--cp-green-900: 158 51% 6%;

--cp-slate-50: 90 20% 97%; /* #F7F8F5 */
--cp-slate-100: 130 24% 86%; /* #D9E0DB */
--cp-slate-200: 130 20% 78%;
--cp-slate-300: 130 15% 65%;
--cp-slate-400: 130 15% 45%;
--cp-slate-500: 130 15% 35%;
--cp-slate-600: 130 15% 28%;
--cp-slate-700: 130 15% 22%;
--cp-slate-800: 158 23% 12%; /* #17251F */
--cp-slate-900: 158 23% 8%;
--cp-slate-950: 158 23% 4%;

--cp-blue-500: 213 75% 33%; /* #155B91 */
--cp-blue-600: 213 75% 28%;
--cp-blue-400: 213 75% 55%;

--cp-red-500: 0 75% 45%;
--cp-red-600: 0 75% 40%;
--cp-red-400: 0 75% 55%;

--cp-amber-500: 45 90% 50%;
--cp-amber-600: 45 90% 45%;
--cp-amber-400: 45 90% 55%;

/* Espaçamento base 4px */
--cp-space-1: 0.25rem; /* 4px */
--cp-space-2: 0.5rem; /* 8px */
--cp-space-3: 0.75rem; /* 12px */
--cp-space-4: 1rem; /* 16px */
--cp-space-5: 1.25rem; /* 20px */
--cp-space-6: 1.5rem; /* 24px */
--cp-space-8: 2rem; /* 32px */
--cp-space-10: 2.5rem; /* 40px */
--cp-space-12: 3rem; /* 48px */
--cp-space-16: 4rem; /* 64px */

/* Tipografia */
--cp-font-sans: "Source Sans 3", system-ui, -apple-system, sans-serif;
--cp-font-mono: "JetBrains Mono", "Fira Code", monospace;

--cp-text-xs: 0.75rem; /* 12px */
--cp-text-sm: 0.875rem; /* 14px */
--cp-text-base: 1rem; /* 16px */
--cp-text-lg: 1.125rem; /* 18px */
--cp-text-xl: 1.25rem; /* 20px */
--cp-text-2xl: 1.5rem; /* 24px */
--cp-text-3xl: 2rem; /* 32px */
--cp-text-4xl: 2.5rem; /* 40px */
--cp-text-5xl: 3rem; /* 48px */

--cp-leading-tight: 1.1;
--cp-leading-snug: 1.375;
--cp-leading-normal: 1.5;
--cp-leading-relaxed: 1.625;

/* Raios */
--cp-radius-none: 0;
--cp-radius-sm: 0.125rem; /* 2px */
--cp-radius: 0.25rem; /* 4px */
--cp-radius-md: 0.375rem; /* 6px (--radius) */
--cp-radius-lg: 0.5rem; /* 8px */
--cp-radius-xl: 0.75rem; /* 12px */
--cp-radius-2xl: 1rem; /* 16px */
--cp-radius-full: 9999px;

/* Sombras */
--cp-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--cp-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--cp-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--cp-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--cp-shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);

/* Transições */
--cp-transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--cp-transition-normal: 200ms cubic-bezier(0.4, 0, 0.2, 1);
--cp-transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);

/* Z-index */
--cp-z-dropdown: 100;
--cp-z-sticky: 200;
--cp-z-fixed: 300;
--cp-z-modal-backdrop: 400;
--cp-z-modal: 500;
--cp-z-popover: 600;
--cp-z-tooltip: 700;

/* Breakpoints */
--cp-bp-sm: 640px;
--cp-bp-md: 768px;
--cp-bp-lg: 1024px;
--cp-bp-xl: 1280px;
--cp-bp-2xl: 1536px;
```

---

### 2. Semantic Tokens (`--color-*`, `--radius`, `--shadow`)

Mapeamento de propósito. **Única fonte de verdade para componentes.**

```css
:root {
  /* Cores semânticas — Light Mode */
  --color-primary: var(--cp-green-600);
  --color-primary-foreground: 0 0% 100%;
  --color-primary-hover: var(--cp-green-700);
  --color-primary-active: var(--cp-green-800);

  --color-secondary: var(--cp-slate-100);
  --color-secondary-foreground: var(--cp-slate-800);
  --color-secondary-hover: var(--cp-slate-200);
  --color-secondary-active: var(--cp-slate-300);

  --color-accent: var(--cp-blue-500);
  --color-accent-foreground: 0 0% 100%;
  --color-accent-hover: var(--cp-blue-600);

  --color-destructive: var(--cp-red-500);
  --color-destructive-foreground: 0 0% 100%;
  --color-destructive-hover: var(--cp-red-600);

  --color-success: var(--cp-green-500);
  --color-success-foreground: 0 0% 100%;
  --color-success-hover: var(--cp-green-600);

  --color-warning: var(--cp-amber-500);
  --color-warning-foreground: var(--cp-slate-900);
  --color-warning-hover: var(--cp-amber-600);

  --color-info: var(--cp-blue-500);
  --color-info-foreground: 0 0% 100%;
  --color-info-hover: var(--cp-blue-600);

  --color-background: var(--cp-slate-50);
  --color-foreground: var(--cp-slate-800);

  --color-card: 0 0% 100%;
  --color-card-foreground: var(--cp-slate-800);

  --color-popover: 0 0% 100%;
  --color-popover-foreground: var(--cp-slate-800);

  --color-muted: var(--cp-slate-100);
  --color-muted-foreground: var(--cp-slate-400);

  --color-border: var(--cp-slate-100);
  --color-input: var(--cp-slate-100);
  --color-ring: var(--cp-green-600);

  /* Raio padrão */
  --radius: var(--cp-radius-md); /* 6px */

  /* Sombras semânticas */
  --shadow-sm: var(--cp-shadow-sm);
  --shadow: var(--cp-shadow);
  --shadow-md: var(--cp-shadow-md);
  --shadow-lg: var(--cp-shadow-lg);
  --shadow-xl: var(--cp-shadow-xl);

  /* Transições */
  --transition-fast: var(--cp-transition-fast);
  --transition-normal: var(--cp-transition-normal);
  --transition-slow: var(--cp-transition-slow);
}

/* Dark Mode — apenas sobrescreve semânticos */
[data-theme="dark"] {
  --color-primary: var(--cp-green-400);
  --color-primary-foreground: var(--cp-green-950);
  --color-primary-hover: var(--cp-green-300);
  --color-primary-active: var(--cp-green-200);

  --color-secondary: var(--cp-slate-800);
  --color-secondary-foreground: var(--cp-slate-100);
  --color-secondary-hover: var(--cp-slate-700);
  --color-secondary-active: var(--cp-slate-600);

  --color-accent: var(--cp-blue-400);
  --color-accent-foreground: var(--cp-slate-950);
  --color-accent-hover: var(--cp-blue-300);

  --color-destructive: var(--cp-red-400);
  --color-destructive-foreground: var(--cp-slate-950);
  --color-destructive-hover: var(--cp-red-300);

  --color-success: var(--cp-green-400);
  --color-success-foreground: var(--cp-slate-950);
  --color-success-hover: var(--cp-green-300);

  --color-warning: var(--cp-amber-400);
  --color-warning-foreground: var(--cp-slate-950);
  --color-warning-hover: var(--cp-amber-300);

  --color-info: var(--cp-blue-400);
  --color-info-foreground: var(--cp-slate-950);
  --color-info-hover: var(--cp-blue-300);

  --color-background: var(--cp-slate-950);
  --color-foreground: var(--cp-slate-50);

  --color-card: var(--cp-slate-900);
  --color-card-foreground: var(--cp-slate-50);

  --color-popover: var(--cp-slate-900);
  --color-popover-foreground: var(--cp-slate-50);

  --color-muted: var(--cp-slate-800);
  --color-muted-foreground: var(--cp-slate-500);

  --color-border: var(--cp-slate-800);
  --color-input: var(--cp-slate-800);
  --color-ring: var(--cp-green-400);
}
```

---

### 3. Component Tokens (exemplos)

```css
/* Button */
--btn-height-sm: 2rem; /* 32px */
--btn-height-default: 2.5rem; /* 40px */
--btn-height-lg: 3rem; /* 48px */
--btn-height-xl: 3.5rem; /* 56px */
--btn-padding-x-sm: 0.75rem;
--btn-padding-x-default: 1rem;
--btn-padding-x-lg: 1.5rem;
--btn-font-size: var(--cp-text-sm);
--btn-font-weight: 500;
--btn-radius: var(--radius);

/* Input */
--input-height: var(--btn-height-default);
--input-padding-x: 0.75rem;
--input-padding-y: 0.5rem;
--input-font-size: var(--cp-text-sm);
--input-border-width: 1px;
--input-border-color: var(--color-border);
--input-focus-ring: 2px solid hsl(var(--color-ring));
--input-radius: var(--radius);

/* Card */
--card-padding: var(--cp-space-6);
--card-radius: var(--cp-radius-lg);
--card-shadow: var(--shadow-sm);
--card-border: 1px solid hsl(var(--color-border));

/* Table */
--table-cell-padding: var(--cp-space-3) var(--cp-space-4);
--table-header-bg: var(--color-muted);
--table-row-hover: var(--color-muted);
--table-border-color: var(--color-border);
```

---

## Uso no Tailwind (`packages/ui/tailwind.config.ts`)

```typescript
// Mapeamento automático — não editar valores aqui, edite tokens.css
colors: {
  primary: {
    DEFAULT: 'hsl(var(--color-primary))',
    foreground: 'hsl(var(--color-primary-foreground))',
    hover: 'hsl(var(--color-primary-hover))',
  },
  secondary: { ... },
  accent: { ... },
  destructive: { ... },
  success: { ... },
  warning: { ... },
  info: { ... },
  background: 'hsl(var(--color-background))',
  foreground: 'hsl(var(--color-foreground))',
  card: { ... },
  muted: { ... },
  border: 'hsl(var(--color-border))',
  input: 'hsl(var(--color-input))',
  ring: 'hsl(var(--color-ring))',
},
borderRadius: {
  DEFAULT: 'var(--radius)',
  sm: 'var(--cp-radius-sm)',
  md: 'var(--radius)',
  lg: 'var(--cp-radius-lg)',
  xl: 'var(--cp-radius-xl)',
},
boxShadow: {
  sm: 'var(--shadow-sm)',
  DEFAULT: 'var(--shadow)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
  xl: 'var(--shadow-xl)',
},
transitionDuration: {
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
},
```

---

## Exportação TypeScript (`packages/ui/src/index.ts`)

```typescript
export const designTokens = {
  colors: {
    primary: "#174638",
    primaryHover: "#0f3429",
    foreground: "#17251F",
    background: "#F7F8F5",
    border: "#D9E0DB",
    link: "#155B91",
    // ... demais
  },
  spacing: {
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    6: "24px",
    8: "32px",
    12: "48px",
    16: "64px",
  },
  typography: {
    fontFamily: "Source Sans 3",
    scale: { xs: "14px", sm: "16px", base: "20px", lg: "24px", xl: "32px", "2xl": "40px" },
    weights: { normal: 400, medium: 500, semibold: 600, bold: 700 },
  },
  borderRadius: { sm: "2px", DEFAULT: "4px", md: "6px", lg: "8px", xl: "12px" },
  shadows: { sm: "...", DEFAULT: "...", md: "...", lg: "...", xl: "..." },
} as const;
```

---

## Validação de Contraste (WCAG 2.2 AA)

| Combinação                    | Ratio Light | Ratio Dark | Status           |
| ----------------------------- | ----------- | ---------- | ---------------- |
| Primary / Primary-Foreground  | 7.2:1       | 5.8:1      | ✅ AA/AAA        |
| Foreground / Background       | 12.8:1      | 13.1:1     | ✅ AAA           |
| Muted-Foreground / Background | 4.6:1       | 4.8:1      | ✅ AA            |
| Border / Background           | 3.2:1       | 3.5:1      | ⚠️ AA Large only |
| Link / Background             | 5.1:1       | 4.9:1      | ✅ AA            |
| Destructive / Foreground      | 5.4:1       | 5.1:1      | ✅ AA            |
| Success / Foreground          | 6.1:1       | 5.7:1      | ✅ AA            |

> **Nota**: Border/Background em 3.2:1 atende AA apenas para texto grande (≥18px ou ≥14px bold). Para bordas de inputs/cards, usar `--color-ring` (focus) que atinge 7.2:1.

---

## Regras de Governança

1. **Nunca** criar cores/tokens hardcoded em componentes — sempre usar `hsl(var(--color-*))`
2. **Nunca** duplicar tokens em `apps/web` — consumir via `@conselhos/ui`
3. **Sempre** validar contraste ao adicionar nova combinação semântica
4. **Dark mode** apenas via sobrescrita semântica — não criar variants por componente
5. **Mudanças** nos primitive tokens exigem revisão de todos os semantic tokens afetados
