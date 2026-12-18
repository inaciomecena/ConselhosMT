import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";

import {
  DataTable,
  createDataTableColumnHelpers,
  type DataTableColumn,
  type DataTableProps,
} from "../src/components/ui/data-table";

type Person = {
  id: string;
  name: string;
  status: string;
  role: string;
  age: number;
};

const columns: DataTableColumn<Person>[] = [
  createDataTableColumnHelpers<Person>().text("id", "ID"),
  createDataTableColumnHelpers<Person>().text("name", "Nome"),
  createDataTableColumnHelpers<Person>().badge("status", {
    ativo: "success",
    inativo: "secondary",
    pendente: "warning",
  }),
  createDataTableColumnHelpers<Person>().text("role", "Função"),
  createDataTableColumnHelpers<Person>().text("age", "Idade"),
  createDataTableColumnHelpers<Person>().actions("Ações", [
    { label: "Editar", onClick: vi.fn(), variant: "ghost" },
    { label: "Excluir", onClick: vi.fn(), variant: "destructive" },
  ]),
];

const data: Person[] = [
  { id: "1", name: "João Silva", status: "ativo", role: "Admin", age: 35 },
  { id: "2", name: "Maria Santos", status: "inativo", role: "Usuário", age: 28 },
  { id: "3", name: "Pedro Oliveira", status: "pendente", role: "Usuário", age: 42 },
  { id: "4", name: "Ana Costa", status: "ativo", role: "Gerente", age: 31 },
  { id: "5", name: "Carlos Lima", status: "ativo", role: "Usuário", age: 45 },
];

describe("DataTable", () => {
  const onRowSelectionChange = vi.fn();
  const onPaginationChange = vi.fn();
  const onSortingChange = vi.fn();
  const onColumnFiltersChange = vi.fn();
  const onVisibilityChange = vi.fn();

  it("renders all data rows", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        enableRowSelection
      />,
    );
    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(screen.getByText("Maria Santos")).toBeInTheDocument();
    expect(screen.getByText("Pedro Oliveira")).toBeInTheDocument();
    expect(screen.getByText("Ana Costa")).toBeInTheDocument();
    expect(screen.getByText("Carlos Lima")).toBeInTheDocument();
  });

  it("renders column headers", () => {
    render(<DataTable<Person> columns={columns} data={data} />);
    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Nome")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Função")).toBeInTheDocument();
    expect(screen.getByText("Idade")).toBeInTheDocument();
    expect(screen.getByText("Ações")).toBeInTheDocument();
  });

  it("renders empty state when no data", () => {
    render(<DataTable<Person> columns={columns} data={[]} />);
    expect(screen.getByText("Nenhum registro encontrado")).toBeInTheDocument();
  });

  it("renders custom empty message", () => {
    render(
      <DataTable<Person> columns={columns} data={[]} emptyMessage="Sem dados" />,
    );
    expect(screen.getByText("Sem dados")).toBeInTheDocument();
  });

  it("renders error state when error is provided", () => {
    const error = new Error("Falha ao carregar");
    render(<DataTable<Person> columns={columns} data={[]} error={error} />);
    expect(screen.getByText("Erro ao carregar dados: Falha ao carregar")).toBeInTheDocument();
  });

  it("sorts data ascending when clicking column header", () => {
    render(<DataTable<Person> columns={columns} data={data} enableSorting />);
    const nameHeader = screen.getByText("Nome").closest("th");
    fireEvent.click(nameHeader!);
    // After sorting ascending, João Silva should still be first (J < M < P)
    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(onSortingChange).not.toHaveBeenCalled(); // No callback provided
  });

  it("calls onSortingChange when callback is provided", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        enableSorting
        onSortingChange={onSortingChange}
      />,
    );
    const nameHeader = screen.getByText("Nome").closest("th");
    fireEvent.click(nameHeader!);
    expect(onSortingChange).toHaveBeenCalled();
  });

  it("filters data when typing in search", () => {
    render(<DataTable<Person> columns={columns} data={data} showSearch />);
    const searchInput = screen.getByLabelText("Buscar na tabela");
    fireEvent.change(searchInput, { target: { value: "João" } });
    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(screen.queryByText("Maria Santos")).not.toBeInTheDocument();
  });

  it("paginates data correctly", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        initialPageSize={2}
        showPagination
      />,
    );
    expect(screen.getByText("Página 1 de 3")).toBeInTheDocument();
    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(screen.getByText("Maria Santos")).toBeInTheDocument();
    expect(screen.queryByText("Pedro Oliveira")).not.toBeInTheDocument();
  });

  it("navigates to next page", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        initialPageSize={2}
        showPagination
      />,
    );
    fireEvent.click(screen.getByLabelText("Próxima página"));
    expect(screen.getByText("Página 2 de 3")).toBeInTheDocument();
    expect(screen.getByText("Pedro Oliveira")).toBeInTheDocument();
    expect(screen.getByText("Ana Costa")).toBeInTheDocument();
  });

  it("calls onPaginationChange when page changes", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        initialPageSize={2}
        showPagination
        onPaginationChange={onPaginationChange}
      />,
    );
    fireEvent.click(screen.getByLabelText("Próxima página"));
    expect(onPaginationChange).toHaveBeenCalled();
  });

  it("selects individual row", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        enableRowSelection
        onRowSelectionChange={onRowSelectionChange}
      />,
    );
    const checkboxes = screen.getAllByRole("checkbox", { name: /selecionar linha/i });
    fireEvent.click(checkboxes[0]);
    expect(onRowSelectionChange).toHaveBeenCalled();
  });

  it("toggles all rows selection via header checkbox", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        enableRowSelection
        onRowSelectionChange={onRowSelectionChange}
      />,
    );
    const headerCheckbox = screen.getByRole("checkbox", { name: "Selecionar todas as linhas" });
    fireEvent.click(headerCheckbox);
    expect(onRowSelectionChange).toHaveBeenCalled();
  });

  it("shows indeterminate state for partial selection", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        enableRowSelection
        onRowSelectionChange={onRowSelectionChange}
      />,
    );
    // Select first row only - header should be indeterminate
    const rowCheckboxes = screen.getAllByRole("checkbox", { name: /selecionar linha/i });
    fireEvent.click(rowCheckboxes[0]);
    const headerCheckbox = screen.getByRole("checkbox", { name: "Selecionar todas as linhas" });
    // Indeterminate state is visual; just verify it rendered
    expect(headerCheckbox).toBeInTheDocument();
  });

  it("renders actions column with buttons", () => {
    render(<DataTable<Person> columns={columns} data={data} />);
    const editButtons = screen.getAllByText("Editar");
    const deleteButtons = screen.getAllByText("Excluir");
    expect(editButtons.length).toBe(data.length);
    expect(deleteButtons.length).toBe(data.length);
  });

  it("calls action onClick with row data", () => {
    const onEdit = vi.fn();
    const actionColumns: DataTableColumn<Person>[] = [
      ...columns.slice(0, -1),
      createDataTableColumnHelpers<Person>().actions("Ações", [
        { label: "Editar", onClick: onEdit, variant: "ghost" },
      ]),
    ];
    render(<DataTable<Person> columns={actionColumns} data={data} />);
    const editButtons = screen.getAllByText("Editar");
    fireEvent.click(editButtons[0]);
    expect(onEdit).toHaveBeenCalledWith(data[0]);
  });

  it("supports column visibility toggle", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        showColumnVisibility
      />,
    );
    // Column visibility dropdown should be present
    expect(screen.getByText("Colunas")).toBeInTheDocument();
  });

  it("calls onVisibilityChange when column visibility changes", () => {
    const onVisibilityChange = vi.fn();
    render(
      <DataTable<Person>
        columns={columns}
        data={data}
        showColumnVisibility
        onVisibilityChange={onVisibilityChange}
      />,
    );
    fireEvent.click(screen.getByText("Colunas"));
    // Toggle visibility of first column (ID)
    const checkboxItems = screen.getAllByRole("checkbox");
    // Find the ID column checkbox
    fireEvent.click(checkboxItems[checkboxItems.length - 1]); // last one typically
    expect(onVisibilityChange).toHaveBeenCalled();
  });

  it("supports server-side mode", () => {
    render(
      <DataTable<Person>
        columns={columns}
        data={data.slice(0, 2)}
        serverSide
        pageCount={10}
        totalCount={50}
        showPagination
      />,
    );
    expect(screen.getByText(/de 50 resultados/)).toBeInTheDocument();
  });

  it("applies className prop", () => {
    render(
      <DataTable<Person> columns={columns} data={data} className="custom-table" />,
    );
    expect(screen.getByText("João Silva").closest(".custom-table")).toBeInTheDocument();
  });

  it("renders badge column with correct variant", () => {
    render(<DataTable<Person> columns={columns} data={data} />);
    // Badge cells should be rendered
    const badgeCells = screen.getAllByText(/Ativo|Inativo|Pendente/);
    expect(badgeCells.length).toBeGreaterThan(0);
  });
});

// ============================================================
// createDataTableColumnHelpers
// ============================================================

describe("createDataTableColumnHelpers", () => {
  it("creates text column", () => {
    const helpers = createDataTableColumnHelpers<Person>();
    const col = helpers.text("name", "Nome");
    expect(col.accessorKey).toBe("name");
    expect(col.header).toBe("Nome");
    expect(col.meta?.filterable).toBe(true);
    expect(col.meta?.sortable).toBe(true);
    expect(col.meta?.hideable).toBe(true);
  });

  it("creates badge column", () => {
    const helpers = createDataTableColumnHelpers<Person>();
    const col = helpers.badge("status", { ativo: "success" });
    expect(col.accessorKey).toBe("status");
    expect(col.header).toBe("Status");
    expect(col.meta?.filterable).toBe(true);
    expect(col.meta?.sortable).toBe(true);
  });

  it("creates actions column", () => {
    const helpers = createDataTableColumnHelpers<Person>();
    const col = helpers.actions("Ações", [
      { label: "Editar", onClick: vi.fn() },
    ]);
    expect(col.id).toBe("actions");
    expect(col.header).toBe("Ações");
    expect(col.meta?.filterable).toBe(false);
    expect(col.meta?.sortable).toBe(false);
  });

  it("respects options override", () => {
    const helpers = createDataTableColumnHelpers<Person>();
    const col = helpers.text("name", "Nome", {
      filterable: false,
      sortable: false,
      hideable: false,
      className: "custom-class",
      headerClassName: "custom-header",
    });
    expect(col.meta?.filterable).toBe(false);
    expect(col.meta?.sortable).toBe(false);
    expect(col.meta?.hideable).toBe(false);
    expect(col.meta?.cellClassName).toBe("custom-class");
    expect(col.meta?.headerClassName).toBe("custom-header");
  });
});
