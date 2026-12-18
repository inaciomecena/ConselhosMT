"use client";

import * as React from "react";
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  useReactTable,
  type VisibilityState,
} from "@tanstack/react-table";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { ChevronDown, ChevronUp, Search, Filter, Columns } from "lucide-react";
import { Badge } from "../ui/badge";

type ColumnMeta = {
  headerClassName?: string;
  cellClassName?: string;
  filterable?: boolean;
  sortable?: boolean;
  hideable?: boolean;
};

type ColumnMetaInput = {
  headerClassName?: string | undefined;
  cellClassName?: string | undefined;
  filterable?: boolean | undefined;
  sortable?: boolean | undefined;
  hideable?: boolean | undefined;
};

function createColumnMeta(meta: ColumnMetaInput): ColumnMeta {
  const result: ColumnMeta = {};
  if (meta.filterable !== undefined) result.filterable = meta.filterable;
  if (meta.sortable !== undefined) result.sortable = meta.sortable;
  if (meta.hideable !== undefined) result.hideable = meta.hideable;
  if (meta.headerClassName !== undefined) result.headerClassName = meta.headerClassName;
  if (meta.cellClassName !== undefined) result.cellClassName = meta.cellClassName;
  return result;
}

export type DataTableColumn<TData> = ColumnDef<TData, unknown> & {
  meta?: ColumnMeta;
};

export interface DataTableProps<TData> {
  columns: DataTableColumn<TData>[];
  data: TData[];
  error?: Error | null;
  emptyMessage?: string;
  searchKey?: string[];
  searchPlaceholder?: string;
  showSearch?: boolean;
  showColumnFilters?: boolean;
  showColumnVisibility?: boolean;
  showPagination?: boolean;
  pageCount?: number;
  initialPageSize?: number;
  onPaginationChange?: (pagination: PaginationState) => void;
  onSortingChange?: (sorting: SortingState) => void;
  onColumnFiltersChange?: (filters: ColumnFiltersState) => void;
  onRowSelectionChange?: (selection: RowSelectionState) => void;
  onVisibilityChange?: (visibility: VisibilityState) => void;
  rowKey?: string | ((row: TData) => string);
  className?: string;
  enableRowSelection?: boolean;
  enableSorting?: boolean;
  enableGlobalFilter?: boolean;
  enableColumnFilters?: boolean;
  enablePagination?: boolean;
  serverSide?: boolean;
  totalCount?: number;
}

function DataTableToolbar<TData extends Record<string, unknown>>({
  table,
  _searchKey,
  searchPlaceholder = "Buscar...",
  showSearch = true,
  showColumnFilters = true,
  showColumnVisibility = true,
}: {
  table: ReturnType<typeof useReactTable<TData>>;
  _searchKey: string[] | undefined;
  searchPlaceholder: string | undefined;
  showSearch: boolean | undefined;
  showColumnFilters: boolean | undefined;
  showColumnVisibility: boolean | undefined;
}) {
  const globalFilter = table.getState().globalFilter as string;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between mb-4">
      {showSearch && (
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={(globalFilter as string) ?? ""}
            onChange={(e) => table.setGlobalFilter(e.target.value)}
            className="pl-9"
            aria-label="Buscar na tabela"
          />
        </div>
      )}

      <div className="flex items-center gap-2">
        {showColumnFilters && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 h-9 px-3">
                <Filter className="h-4 w-4" />
                <span>Filtros</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-2">
              {table
                .getAllColumns()
                .filter((col) => col.getCanFilter?.())
                .map((column) => (
                  <div key={column.id} className="space-y-2 p-2">
                    <label className="font-medium text-sm">{column.id}</label>
                    {column.getFilterValue?.() !== undefined && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => column.setFilterValue(undefined)}
                      >
                        Limpar filtro
                      </Button>
                    )}
                    <Input
                      type="text"
                      placeholder={`Filtrar ${column.id}...`}
                      value={(column.getFilterValue?.() as string) ?? ""}
                      onChange={(e) => column.setFilterValue(e.target.value)}
                      className="w-full"
                    />
                  </div>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {showColumnVisibility && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 h-9 px-3">
                <Columns className="h-4 w-4" />
                <span>Colunas</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 p-2">
              {table
                .getAllColumns()
                .filter((col) => col.getCanHide?.())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(checked) => column.toggleVisibility(checked)}
                    className="capitalize"
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}

function DataTablePagination<TData>({
  table,
  pageCount,
  showPagination = true,
}: {
  table: ReturnType<typeof useReactTable<TData>>;
  pageCount: number | undefined;
  showPagination: boolean | undefined;
}) {
  if (!showPagination) return null;

  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const pageCount_ = pageCount ?? table.getPageCount();

  return (
    <div className="flex items-center justify-between py-4 border-t border-border">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>
          Página {pageIndex + 1} de {pageCount_}
        </span>
        <Select
          value={String(pageSize)}
          onValueChange={(value) => table.setPageSize(Number(value))}
        >
          <SelectTrigger className="w-[100px] h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[10, 20, 30, 40, 50].map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size} por página
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          aria-label="Página anterior"
        >
          <ChevronUp className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          aria-label="Próxima página"
        >
          <ChevronDown className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function DataTableEmpty<TData>({
  table,
  data,
  emptyMessage = "Nenhum registro encontrado",
}: {
  table: ReturnType<typeof useReactTable<TData>>;
  data: TData[];
  emptyMessage?: string;
}) {
  const columnCount = table.getAllLeafColumns().length;

  if (data.length === 0) {
    return (
      <TableRow>
        <TableCell colSpan={columnCount} className="h-24 text-center">
          <div className="flex flex-col items-center justify-center gap-2">
            <span className="text-muted-foreground">{emptyMessage}</span>
          </div>
        </TableCell>
      </TableRow>
    );
  }

  return null;
}

const includesFilterFn = (
  row: { getValue: (id: string) => unknown },
  columnId: string,
  value: unknown,
) => {
  const rowValue = row.getValue(columnId);
  if (rowValue == null) return false;
  return String(rowValue).toLowerCase().includes(String(value).toLowerCase());
};

export function DataTable<TData extends Record<string, unknown>>({
  columns,
  data,
  error = null,
  emptyMessage = "Nenhum registro encontrado",
  searchKey,
  searchPlaceholder,
  showSearch = true,
  showColumnFilters = true,
  showColumnVisibility = true,
  showPagination = true,
  pageCount,
  initialPageSize = 10,
  onPaginationChange,
  onSortingChange,
  onColumnFiltersChange,
  onRowSelectionChange,
  onVisibilityChange,
  rowKey = "id",
  className,
  enableRowSelection = false,
  enableSorting = true,
  enableGlobalFilter = true,
  enableColumnFilters = true,
  enablePagination = true,
  serverSide = false,
  totalCount,
}: DataTableProps<TData>) {
  const getRowId = React.useCallback(
    (row: TData) =>
      typeof rowKey === "function" ? rowKey(row) : String(row[rowKey as keyof TData]),
    [rowKey],
  );

  const tableOptions: Parameters<typeof useReactTable<TData>>[0] = {
    data,
    columns,
    getRowId,
    state: {
      pagination: { pageIndex: 0, pageSize: initialPageSize },
      sorting: [],
      columnFilters: [],
      globalFilter: "",
      rowSelection: {},
      columnVisibility: {},
    },
    manualPagination: serverSide,
    manualSorting: serverSide,
    manualFiltering: serverSide,
    getCoreRowModel: getCoreRowModel(),
    globalFilterFn: includesFilterFn,
  };

  if (onPaginationChange) {
    tableOptions.onPaginationChange = (updater) => {
      const newPagination =
        typeof updater === "function" ? updater(table.getState().pagination) : updater;
      onPaginationChange(newPagination);
    };
  }
  if (onSortingChange) {
    tableOptions.onSortingChange = (updater) => {
      const newSorting =
        typeof updater === "function" ? updater(table.getState().sorting) : updater;
      onSortingChange(newSorting);
    };
  }
  if (onColumnFiltersChange) {
    tableOptions.onColumnFiltersChange = (updater) => {
      const newFilters =
        typeof updater === "function" ? updater(table.getState().columnFilters) : updater;
      onColumnFiltersChange(newFilters);
    };
  }
  if (onRowSelectionChange) {
    tableOptions.onRowSelectionChange = (updater) => {
      const newSelection =
        typeof updater === "function" ? updater(table.getState().rowSelection) : updater;
      onRowSelectionChange(newSelection);
    };
  }
  if (onVisibilityChange) {
    tableOptions.onColumnVisibilityChange = (updater) => {
      const newVisibility =
        typeof updater === "function" ? updater(table.getState().columnVisibility) : updater;
      onVisibilityChange(newVisibility);
    };
  }
  if (serverSide) {
    tableOptions.pageCount = pageCount ?? -1;
  }
  if (enableSorting) {
    tableOptions.getSortedRowModel = getSortedRowModel();
  }
  if (enableGlobalFilter || enableColumnFilters) {
    tableOptions.getFilteredRowModel = getFilteredRowModel();
  }
  if (enablePagination) {
    tableOptions.getPaginationRowModel = getPaginationRowModel();
  }

  const table = useReactTable(tableOptions);

  if (error) {
    return (
      <div
        className={cn("rounded-md border border-destructive/50 bg-destructive/10 p-4", className)}
      >
        <div className="flex items-center gap-2 text-destructive">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p>Erro ao carregar dados: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)}>
      <DataTableToolbar
        table={table}
        _searchKey={searchKey}
        searchPlaceholder={searchPlaceholder}
        showSearch={showSearch}
        showColumnFilters={showColumnFilters}
        showColumnVisibility={showColumnVisibility}
      />

      <div className="rounded-md border border-border overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const headerClassName = (header.column.columnDef.meta as ColumnMeta | undefined)
                    ?.headerClassName;
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "font-medium text-foreground",
                        header.column.getCanSort() && "cursor-pointer select-none hover:bg-muted",
                        header.column.getIsSorted() && "bg-muted",
                        headerClassName,
                      )}
                      onClick={header.column.getToggleSortingHandler()}
                      style={{
                        width: header.column.getSize(),
                      }}
                    >
                      {header.isPlaceholder ? null : (
                        <div className="flex items-center gap-2">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span className="inline-flex h-4 w-4 items-center justify-center">
                              {header.column.getIsSorted() === "asc" ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : header.column.getIsSorted() === "desc" ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4 opacity-50" />
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {(() => {
              if (!enableRowSelection) return null;
              const headerGroups = table.getHeaderGroups();
              if (headerGroups.length === 0) return null;
              const firstHeaderGroup = headerGroups[0]!;
              return (
                <TableRow>
                  {firstHeaderGroup.headers.map((header) => (
                    <TableHead key={header.id} className="p-2">
                      {header.index === 0 &&
                        (() => {
                          const allSelected = table.getIsAllPageRowsSelected();
                          const isIndeterminate =
                            typeof allSelected === "string" && allSelected === "indeterminate";
                          const isChecked = allSelected === true || isIndeterminate;
                          return (
                            <Checkbox
                              checked={isChecked}
                              onCheckedChange={(checked) =>
                                table.toggleAllPageRowsSelected(checked === true)
                              }
                              aria-label="Selecionar todas as linhas"
                            />
                          );
                        })()}
                    </TableHead>
                  ))}
                </TableRow>
              );
            })()}
            {DataTableEmpty({ table, data, emptyMessage })}
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                className={cn(
                  "hover:bg-muted/50 transition-colors",
                  table.getState().rowSelection[row.id] && "bg-primary/5",
                )}
              >
                {enableRowSelection && (
                  <TableCell className="p-2">
                    <Checkbox
                      checked={table.getState().rowSelection[row.id] === true}
                      onCheckedChange={(checked) => row.toggleSelected(checked === true)}
                      aria-label={`Selecionar linha ${row.index + 1}`}
                    />
                  </TableCell>
                )}
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      "p-3",
                      (cell.column.columnDef.meta as ColumnMeta | undefined)?.cellClassName,
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <DataTablePagination table={table} pageCount={pageCount} showPagination={showPagination} />

      {serverSide && totalCount !== undefined && (
        <div className="mt-2 text-sm text-muted-foreground">
          Mostrando{" "}
          {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}a{" "}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            totalCount,
          )}{" "}
          de {totalCount} resultados
        </div>
      )}
    </div>
  );
}

export function createDataTableColumnHelpers<TData>() {
  return {
    text: (
      accessorKey: keyof TData,
      header: string,
      options?: {
        cell?: (value: TData[keyof TData], row: TData) => React.ReactNode;
        filterable?: boolean;
        sortable?: boolean;
        hideable?: boolean;
        className?: string;
        headerClassName?: string;
      },
    ): DataTableColumn<TData> => ({
      accessorKey: String(accessorKey),
      header,
      cell: ({ getValue }) =>
        options?.cell
          ? options.cell(getValue() as TData[keyof TData], getValue() as unknown as TData)
          : String(getValue() ?? ""),
      meta: createColumnMeta({
        filterable: options?.filterable ?? true,
        sortable: options?.sortable ?? true,
        hideable: options?.hideable ?? true,
        headerClassName: options?.headerClassName,
        cellClassName: options?.className,
      }),
    }),

    badge: (
      accessorKey: keyof TData,
      header: string,
      variantMap: Record<
        string,
        "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info"
      >,
      options?: {
        filterable?: boolean;
        sortable?: boolean;
        hideable?: boolean;
      },
    ): DataTableColumn<TData> => ({
      accessorKey: String(accessorKey),
      header,
      cell: ({ getValue }) => {
        const value = String(getValue() ?? "");
        const variant = variantMap[value] ?? "default";
        return <Badge variant={variant}>{value}</Badge>;
      },
      meta: createColumnMeta({
        filterable: options?.filterable ?? true,
        sortable: options?.sortable ?? true,
        hideable: options?.hideable ?? true,
      }),
    }),

    actions: (
      header: string,
      actions: Array<{
        label: string;
        onClick: (row: TData) => void;
        variant?: "default" | "destructive" | "outline" | "ghost" | "link";
        icon?: React.ReactNode;
        disabled?: (row: TData) => boolean;
        ariaLabel?: (row: TData) => string;
      }>,
      options?: {
        hideable?: boolean;
      },
    ): DataTableColumn<TData> => ({
      id: "actions",
      header,
      cell: ({ row }) => (
        <div className="flex items-center gap-1 justify-end">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant ?? "ghost"}
              size="icon"
              onClick={() => action.onClick(row.original)}
              disabled={action.disabled?.(row.original)}
              aria-label={action.ariaLabel?.(row.original) ?? action.label}
            >
              {action.icon}
            </Button>
          ))}
        </div>
      ),
      meta: createColumnMeta({
        filterable: false,
        sortable: false,
        hideable: options?.hideable ?? true,
      }),
    }),
  };
}
