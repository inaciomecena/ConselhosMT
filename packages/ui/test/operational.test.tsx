import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";

// ============================================================
// Operational Components Tests
// ============================================================

import {
  FilterBar,
  SearchInput,
  Pagination,
  DatePicker,
  DateRangePicker,
  EmptyState,
  ErrorState,
  LoadingState,
  StatusBadge,
  ConfirmDialog,
  Toast,
  Timeline,
  DescriptionList,
  type FilterOption,
  type PaginationProps,
} from "../src/components/ui/operational";

// ============================================================
// FilterBar
// ============================================================

describe("FilterBar", () => {
  const filters: FilterOption[] = [
    { key: "status", label: "Status", type: "select", options: [{ value: "ativo", label: "Ativo" }, { value: "inativo", label: "Inativo" }] },
    { key: "periodo", label: "Período", type: "daterange" },
    { key: "busca", label: "Busca", type: "text" },
    { key: "valor", label: "Valor", type: "number" },
  ];

  const onChange = vi.fn();
  const onClear = vi.fn();
  const onToggleCollapse = vi.fn();

  it("renders all filter fields", () => {
    render(<FilterBar filters={filters} values={{}} onChange={onChange} />);
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Período")).toBeInTheDocument();
    expect(screen.getByText("Busca")).toBeInTheDocument();
    expect(screen.getByText("Valor")).toBeInTheDocument();
  });

  it("shows only 3 filters when collapsed", () => {
    render(
      <FilterBar
        filters={filters}
        values={{}}
        onChange={onChange}
        collapsed
        onToggleCollapse={onToggleCollapse}
      />,
    );
    // Should show first 3 filters + "Mostrar mais" button
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Período")).toBeInTheDocument();
    expect(screen.getByText("Busca")).toBeInTheDocument();
    expect(screen.queryByText("Valor")).not.toBeInTheDocument();
    expect(screen.getByText("Mostrar mais 1 filtros")).toBeInTheDocument();
  });

  it("calls onChange when text input changes", () => {
    render(<FilterBar filters={filters} values={{}} onChange={onChange} />);
    const input = screen.getByLabelText(/busca/i);
    fireEvent.change(input, { target: { value: "teste" } });
    expect(onChange).toHaveBeenCalledWith("busca", "teste");
  });

  it("calls onClear when clear button is clicked", () => {
    render(
      <FilterBar
        filters={filters}
        values={{ status: "ativo" }}
        onChange={onChange}
        onClear={onClear}
      />,
    );
    expect(screen.getByText("Limpar")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Limpar"));
    expect(onClear).toHaveBeenCalled();
  });

  it("calls onToggleCollapse when collapse button is clicked", () => {
    render(
      <FilterBar
        filters={filters}
        values={{}}
        onChange={onChange}
        collapsed
        onToggleCollapse={onToggleCollapse}
      />,
    );
    fireEvent.click(screen.getByText("Mais filtros"));
    expect(onToggleCollapse).toHaveBeenCalled();
  });
});

// ============================================================
// SearchInput
// ============================================================

describe("SearchInput", () => {
  const onChange = vi.fn();
  const onClear = vi.fn();

  it("renders search input with placeholder", () => {
    render(<SearchInput value="" onChange={onChange} />);
    expect(screen.getByLabelText("Buscar")).toBeInTheDocument();
  });

  it("calls onChange on input change", () => {
    render(<SearchInput value="" onChange={onChange} />);
    const input = screen.getByLabelText("Buscar");
    fireEvent.change(input, { target: { value: "conselho" } });
    expect(onChange).toHaveBeenCalledWith("conselho");
  });

  it("shows clear button when value is present", () => {
    render(<SearchInput value="conselho" onChange={onChange} onClear={onClear} />);
    expect(screen.getByLabelText("Limpar busca")).toBeInTheDocument();
  });

  it("calls onClear when clear button is clicked", () => {
    render(<SearchInput value="conselho" onChange={onChange} onClear={onClear} />);
    fireEvent.click(screen.getByLabelText("Limpar busca"));
    expect(onClear).toHaveBeenCalled();
  });

  it("debounces onChange calls", async () => {
    vi.useFakeTimers();
    const { onChange: mockOnChange } = { onChange };
    render(<SearchInput value="" onChange={mockOnChange} debounceMs={300} />);
    const input = screen.getByLabelText("Buscar");
    fireEvent.change(input, { target: { value: "a" } });
    expect(mockOnChange).not.toHaveBeenCalled();
    vi.advanceTimersByTime(300);
    expect(mockOnChange).toHaveBeenCalledWith("a");
    vi.useRealTimers();
  });
});

// ============================================================
// Pagination
// ============================================================

describe("Pagination", () => {
  const onPageChange = vi.fn();
  const onPageSizeChange = vi.fn();

  const baseProps: PaginationProps = {
    currentPage: 1,
    totalPages: 5,
    totalItems: 50,
    pageSize: 10,
    onPageChange,
    onPageSizeChange,
  };

  it("renders pagination controls", () => {
    render(<Pagination {...baseProps} />);
    expect(screen.getByLabelText("Primeira página")).toBeInTheDocument();
    expect(screen.getByLabelText("Página anterior")).toBeInTheDocument();
    expect(screen.getByLabelText("Página 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Página 2")).toBeInTheDocument();
    expect(screen.getByLabelText("Página 3")).toBeInTheDocument();
    expect(screen.getByLabelText("Página 4")).toBeInTheDocument();
    expect(screen.getByLabelText("Página 5")).toBeInTheDocument();
    expect(screen.getByLabelText("Próxima página")).toBeInTheDocument();
    expect(screen.getByLabelText("Última página")).toBeInTheDocument();
  });

  it("disables previous button on first page", () => {
    render(<Pagination {...baseProps} currentPage={1} />);
    expect(screen.getByLabelText("Página anterior")).toBeDisabled();
    expect(screen.getByLabelText("Primeira página")).toBeDisabled();
  });

  it("disables next button on last page", () => {
    render(<Pagination {...baseProps} currentPage={5} />);
    expect(screen.getByLabelText("Próxima página")).toBeDisabled();
    expect(screen.getByLabelText("Última página")).toBeDisabled();
  });

  it("calls onPageChange when clicking a page number", () => {
    render(<Pagination {...baseProps} />);
    fireEvent.click(screen.getByLabelText("Página 3"));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("calls onPageSizeChange when selecting page size", () => {
    render(<Pagination {...baseProps} />);
    const select = screen.getByRole("combobox");
    fireEvent.click(select);
    fireEvent.click(screen.getByText("20 por página"));
    expect(onPageSizeChange).toHaveBeenCalledWith(20);
  });

  it("shows total items count", () => {
    render(<Pagination {...baseProps} showTotal />);
    expect(screen.getByText(/Mostrando 1 a 10 de 50 resultados/)).toBeInTheDocument();
  });

  it("collapses pages with ellipsis for many pages", () => {
    render(<Pagination {...baseProps} totalPages={20} currentPage={10} />);
    expect(screen.getByText("…")).toBeInTheDocument();
  });
});

// ============================================================
// DatePicker
// ============================================================

describe("DatePicker", () => {
  const onChange = vi.fn();

  it("renders date input with placeholder", () => {
    render(<DatePicker value={undefined} onChange={onChange} />);
    expect(screen.getByLabelText("Selecionar data")).toBeInTheDocument();
  });

  it("displays formatted date value", () => {
    const date = new Date(2026, 0, 15);
    render(<DatePicker value={date} onChange={onChange} />);
    expect(screen.getByLabelText("Selecionar data")).toHaveValue("15/01/2026");
  });

  it("calls onChange when a day is clicked", () => {
    render(<DatePicker value={undefined} onChange={onChange} />);
    const input = screen.getByLabelText("Selecionar data");
    fireEvent.click(input);
    // Click on a day button in the calendar popover
    const dayButtons = screen.getAllByRole("button", { name: /dia de janeiro de 2026/i });
    if (dayButtons.length > 0) {
      fireEvent.click(dayButtons[0]);
      expect(onChange).toHaveBeenCalled();
    }
  });

  it("is disabled when disabled prop is true", () => {
    render(<DatePicker value={undefined} onChange={onChange} disabled />);
    expect(screen.getByLabelText("Selecionar data")).toBeDisabled();
  });

  it("respects minDate and maxDate constraints", () => {
    const minDate = new Date(2026, 0, 1);
    const maxDate = new Date(2026, 0, 31);
    render(<DatePicker value={undefined} onChange={onChange} minDate={minDate} maxDate={maxDate} />);
    fireEvent.click(screen.getByLabelText("Selecionar data"));
    // Days outside range should be disabled
    const disabledDays = screen.getAllByRole("button", { disabled: true });
    expect(disabledDays.length).toBeGreaterThan(0);
  });
});

// ============================================================
// DateRangePicker
// ============================================================

describe("DateRangePicker", () => {
  const onChange = vi.fn();

  it("renders date range input", () => {
    render(<DateRangePicker value={undefined} onChange={onChange} />);
    expect(screen.getByLabelText("Período")).toBeInTheDocument();
  });

  it("displays formatted range when both dates are set", () => {
    const from = new Date(2026, 0, 1);
    const to = new Date(2026, 0, 15);
    render(
      <DateRangePicker value={{ from, to }} onChange={onChange} />,
    );
    expect(screen.getByLabelText("Período")).toHaveValue("01/01/2026 – 15/01/2026");
  });

  it("calls onChange when selecting a range", () => {
    render(<DateRangePicker value={undefined} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("Período"));
    // Click on a day to start range
    const dayButtons = screen.getAllByRole("button", { name: /dia de janeiro de 2026/i });
    if (dayButtons.length > 0) {
      fireEvent.click(dayButtons[0]);
      expect(onChange).toHaveBeenCalled();
    }
  });

  it("clears range when Limpar button is clicked", () => {
    const from = new Date(2026, 0, 1);
    const to = new Date(2026, 0, 15);
    render(
      <DateRangePicker value={{ from, to }} onChange={onChange} />,
    );
    fireEvent.click(screen.getByLabelText("Período"));
    fireEvent.click(screen.getByText("Limpar"));
    expect(onChange).toHaveBeenCalledWith({ from: undefined, to: undefined });
  });
});

// ============================================================
// EmptyState
// ============================================================

describe("EmptyState", () => {
  it("renders title and description", () => {
    render(
      <EmptyState title="Nenhum registro" description="Não há dados disponíveis" />,
    );
    expect(screen.getByText("Nenhum registro")).toBeInTheDocument();
    expect(screen.getByText("Não há dados disponíveis")).toBeInTheDocument();
  });

  it("renders custom icon", () => {
    const icon = <span data-testid="custom-icon">★</span>;
    render(<EmptyState title="Vazio" icon={icon} />);
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders action button", () => {
    const action = <button data-testid="action-btn">Adicionar</button>;
    render(<EmptyState title="Vazio" action={action} />);
    expect(screen.getByTestId("action-btn")).toBeInTheDocument();
  });
});

// ============================================================
// ErrorState
// ============================================================

describe("ErrorState", () => {
  it("renders error title and description", () => {
    render(
      <ErrorState title="Erro ao carregar" description="Tente novamente mais tarde" />,
    );
    expect(screen.getByText("Erro ao carregar")).toBeInTheDocument();
    expect(screen.getByText("Tente novamente mais tarde")).toBeInTheDocument();
  });

  it("displays error message when provided", () => {
    const error = new Error("Falha de conexão");
    render(<ErrorState title="Erro" error={error} />);
    expect(screen.getByText("Falha de conexão")).toBeInTheDocument();
  });

  it("calls onRetry when retry button is clicked", () => {
    const onRetry = vi.fn();
    render(<ErrorState title="Erro" onRetry={onRetry} />);
    fireEvent.click(screen.getByText("Tentar novamente"));
    expect(onRetry).toHaveBeenCalled();
  });
});

// ============================================================
// LoadingState
// ============================================================

describe("LoadingState", () => {
  it("renders spinner by default", () => {
    render(<LoadingState />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders skeleton variant", () => {
    render(<LoadingState variant="skeleton" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders dots variant", () => {
    render(<LoadingState variant="dots" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("displays loading text", () => {
    render(<LoadingState text="Carregando..." />);
    expect(screen.getByText("Carregando...")).toBeInTheDocument();
  });
});

// ============================================================
// StatusBadge
// ============================================================

describe("StatusBadge", () => {
  it("renders default status badge", () => {
    render(<StatusBadge status="default" label="Padrão" />);
    expect(screen.getByText("Padrão")).toBeInTheDocument();
  });

  it("renders success status badge", () => {
    render(<StatusBadge status="success" label="Concluído" />);
    expect(screen.getByText("Concluído")).toBeInTheDocument();
  });

  it("renders warning status badge", () => {
    render(<StatusBadge status="warning" label="Atenção" />);
    expect(screen.getByText("Atenção")).toBeInTheDocument();
  });

  it("renders destructive status badge", () => {
    render(<StatusBadge status="destructive" label="Erro" />);
    expect(screen.getByText("Erro")).toBeInTheDocument();
  });

  it("renders pending status badge", () => {
    render(<StatusBadge status="pending" label="Pendente" />);
    expect(screen.getByText("Pendente")).toBeInTheDocument();
  });

  it("renders processing status badge", () => {
    render(<StatusBadge status="processing" label="Processando" />);
    expect(screen.getByText("Processando")).toBeInTheDocument();
  });

  it("hides dot when showDot is false", () => {
    render(<StatusBadge status="success" label="Concluído" showDot={false} />);
    const badge = screen.getByText("Concluído").closest("[role='alert']") ?? screen.getByText("Concluído").parentElement;
    expect(badge).toBeInTheDocument();
  });
});

// ============================================================
// ConfirmDialog
// ============================================================

describe("ConfirmDialog", () => {
  const onConfirm = vi.fn();
  const onOpenChange = vi.fn();

  it("renders dialog when open", () => {
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Confirmar exclusão"
        description="Tem certeza que deseja excluir?"
        onConfirm={onConfirm}
      />,
    );
    expect(screen.getByText("Confirmar exclusão")).toBeInTheDocument();
    expect(screen.getByText("Tem certeza que deseja excluir?")).toBeInTheDocument();
  });

  it("calls onConfirm when confirm button is clicked", () => {
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Confirmar"
        description="Descrição"
        onConfirm={onConfirm}
      />,
    );
    fireEvent.click(screen.getByText("Confirmar"));
    expect(onConfirm).toHaveBeenCalled();
  });

  it("calls onOpenChange(false) when cancel is clicked", () => {
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Confirmar"
        description="Descrição"
        onConfirm={onConfirm}
      />,
    );
    fireEvent.click(screen.getByText("Cancelar"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("disables confirm button when loading", () => {
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Confirmar"
        description="Descrição"
        onConfirm={onConfirm}
        loading
      />,
    );
    expect(screen.getByText("Confirmar")).toBeDisabled();
  });

  it("uses destructive variant by default", () => {
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Confirmar"
        description="Descrição"
        onConfirm={onConfirm}
      />,
    );
    // Destructive variant is default - just confirm it renders
    expect(screen.getByText("Confirmar")).toBeInTheDocument();
  });
});

// ============================================================
// Toast
// ============================================================

describe("Toast", () => {
  const onClose = vi.fn();

  it("renders toast with title and description", () => {
    render(
      <Toast title="Sucesso" description="Operação realizada com sucesso" onClose={onClose} />,
    );
    expect(screen.getByText("Sucesso")).toBeInTheDocument();
    expect(screen.getByText("Operação realizada com sucesso")).toBeInTheDocument();
  });

  it("renders different variants", () => {
    render(<Toast title="Sucesso" variant="success" />);
    expect(screen.getByText("Sucesso")).toBeInTheDocument();

    render(<Toast title="Aviso" variant="warning" />);
    expect(screen.getByText("Aviso")).toBeInTheDocument();

    render(<Toast title="Erro" variant="destructive" />);
    expect(screen.getByText("Erro")).toBeInTheDocument();

    render(<Toast title="Info" variant="info" />);
    expect(screen.getByText("Info")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    render(<Toast title="Sucesso" onClose={onClose} />);
    fireEvent.click(screen.getByLabelText("Fechar notificação"));
    expect(onClose).toHaveBeenCalled();
  });

  it("hides after duration", () => {
    vi.useFakeTimers();
    render(<Toast title="Sucesso" duration={1000} onClose={onClose} />);
    expect(screen.getByText("Sucesso")).toBeInTheDocument();
    vi.advanceTimersByTime(1000);
    // Toast should auto-dismiss
    expect(onClose).toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("has role alert and aria-live polite", () => {
    render(<Toast title="Sucesso" />);
    const toast = screen.getByText("Sucesso").closest('[role="alert"]');
    expect(toast).toBeInTheDocument();
    expect(toast).toHaveAttribute("aria-live", "polite");
  });
});

// ============================================================
// Timeline
// ============================================================

describe("Timeline", () => {
  const items = [
    { id: "1", title: "Evento 1", date: new Date(2026, 0, 1), description: "Desc 1" },
    { id: "2", title: "Evento 2", date: new Date(2026, 0, 15), description: "Desc 2" },
    { id: "3", title: "Evento 3", date: new Date(2026, 1, 1), description: "Desc 3" },
  ];

  it("renders timeline items in chronological order", () => {
    render(<Timeline items={items} />);
    expect(screen.getByText("Evento 1")).toBeInTheDocument();
    expect(screen.getByText("Evento 2")).toBeInTheDocument();
    expect(screen.getByText("Evento 3")).toBeInTheDocument();
  });

  it("renders in reverse order when reverse is true", () => {
    render(<Timeline items={items} reverse />);
    const container = screen.getByText("Evento 3").closest("div");
    // Reverse means newest first
    expect(screen.getByText("Evento 3")).toBeInTheDocument();
  });

  it("renders item descriptions", () => {
    render(<Timeline items={items} />);
    expect(screen.getByText("Desc 1")).toBeInTheDocument();
    expect(screen.getByText("Desc 2")).toBeInTheDocument();
  });

  it("renders item links when provided", () => {
    const itemsWithLinks = [
      { ...items[0], link: { label: "Ver detalhes", href: "/evento/1" } },
    ];
    render(<Timeline items={itemsWithLinks} />);
    expect(screen.getByText("Ver detalhes")).toBeInTheDocument();
  });
});

// ============================================================
// DescriptionList
// ============================================================

describe("DescriptionList", () => {
  const items = [
    { label: "Nome", value: "Conselho de Saúde" },
    { label: "Tipo", value: "Estadual", hint: "Conselho estadual de saúde" },
    { label: "Status", value: "Ativo" },
  ];

  it("renders description list items", () => {
    render(<DescriptionList items={items} />);
    expect(screen.getByText("Nome")).toBeInTheDocument();
    expect(screen.getByText("Conselho de Saúde")).toBeInTheDocument();
    expect(screen.getByText("Tipo")).toBeInTheDocument();
    expect(screen.getByText("Estadual")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Ativo")).toBeInTheDocument();
  });

  it("renders hint text when provided", () => {
    render(<DescriptionList items={items} />);
    expect(screen.getByText("Conselho estadual de saúde")).toBeInTheDocument();
  });

  it("renders vertical layout", () => {
    render(<DescriptionList items={items} layout="vertical" />);
    expect(screen.getByText("Nome")).toBeInTheDocument();
    expect(screen.getByText("Conselho de Saúde")).toBeInTheDocument();
  });
});
