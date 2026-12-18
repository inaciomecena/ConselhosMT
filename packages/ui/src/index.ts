/**
 * @conselhos/ui — Design System Compartilhado
 *
 * Tokens, tipografia, grid e componentes centralizados para:
 * - Portal público estadual (A)
 * - Portais individuais dos conselhos (B)
 * - Ambiente administrativo e área dos membros (C)
 *
 * Todos os tokens são definidos como CSS Custom Properties em tokens.css
 * e mapeados para utilitários Tailwind em tailwind.config.ts.
 */

export { cn } from "./lib/utils";

// Componentes
export * from "./components/ui";

export const packageScope = "@conselhos/ui" as const;

export const designTokens = {
  colors: {
    primary: "#174638",
    primaryHover: "#133a2f",
    primaryLight: "#e8f0ec",
    text: "#17251F",
    textMuted: "#5a6b63",
    background: "#F7F8F5",
    surface: "#FFFFFF",
    border: "#D9E0DB",
    link: "#155B91",
    linkHover: "#0f4a76",
    success: "#1a7f3e",
    successLight: "#e8f5ed",
    warning: "#d4a800",
    warningLight: "#fef9e7",
    error: "#c0392b",
    errorLight: "#fdedec",
    info: "#155B91",
    infoLight: "#e8eef7",
  },
  typography: {
    fontFamily: {
      sans: "'Source Sans 3', system-ui, sans-serif",
      heading: "'Source Sans 3', system-ui, sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.1,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
    },
    letterSpacing: {
      tight: "-0.02em",
      normal: "0",
      wide: "0.02em",
    },
  },
  spacing: {
    0: "0",
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem",
    20: "5rem",
    24: "6rem",
  },
  borderRadius: {
    none: "0",
    sm: "0.125rem",
    DEFAULT: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  },
  transitions: {
    fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
    normal: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
    slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
  breakpoints: {
    xs: "375px",
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1440px",
    "3xl": "1920px",
  },
  zIndex: {
    hide: -1,
    base: 0,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    modalBackdrop: 400,
    modal: 500,
    popover: 600,
    tooltip: 700,
  },
} as const;

export type DesignTokens = typeof designTokens;
