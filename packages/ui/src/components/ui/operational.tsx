"use client";

import * as React from "react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  Search,
  X,
  Loader2,
  AlertCircle,
  CheckCircle,
  Info,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
  isSameDay,
  isSameMonth,
  isToday,
} from "date-fns";
import { ptBR } from "date-fns/locale";

export interface FilterOption {
  key: string;
  label: string;
  options?: Array<{ value: string; label: string }>;
  type?: "select" | "multiselect" | "date" | "daterange" | "text" | "number";
  placeholder?: string;
}

export interface FilterBarProps {
  filters: FilterOption[];
  values: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
  onClear?: () => void;
  className?: string;
  showClear?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function FilterBar({
  filters,
  values,
  onChange,
  onClear,
  className,
  showClear = true,
  collapsed = false,
  onToggleCollapse,
}: FilterBarProps) {
  const visibleFilters = collapsed ? filters.slice(0, 3) : filters;
  const hasMore = filters.length > 3 && collapsed;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Filtros</h3>
            <div className="flex items-center gap-2">
              {onToggleCollapse && (
                <Button variant="ghost" size="sm" onClick={onToggleCollapse} className="gap-1">
                  {collapsed ? "Mais filtros" : "Menos filtros"}
                  {collapsed ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </Button>
              )}
              {showClear && onClear && Object.keys(values).length > 0 && (
                <Button variant="ghost" size="sm" onClick={onClear} className="gap-1">
                  <X className="h-4 w-4" />
                  Limpar
                </Button>
              )}
            </div>
          </div>

          <div
            className={cn("grid gap-4", "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4")}
          >
            {visibleFilters.map((filter) => (
              <FilterField
                key={filter.key}
                filter={filter}
                value={values[filter.key]}
                onChange={(value) => onChange(filter.key, value)}
              />
            ))}
          </div>

          {hasMore && (
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleCollapse}
              className="w-fit mx-auto"
            >
              Mostrar mais {filters.length - 3} filtros
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function FilterField({
  filter,
  value,
  onChange,
}: {
  filter: FilterOption;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  switch (filter.type) {
    case "select":
      return (
        <div className="space-y-1.5">
          <Label htmlFor={`filter-${filter.key}`} className="text-sm">
            {filter.label}
          </Label>
          <Select value={value as string} onValueChange={onChange}>
            <SelectTrigger id={`filter-${filter.key}`}>
              <SelectValue placeholder={filter.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {filter.options?.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      );

    case "date":
      return (
        <div className="space-y-1.5">
          <Label htmlFor={`filter-${filter.key}`} className="text-sm">
            {filter.label}
          </Label>
          <DatePicker
            id={`filter-${filter.key}`}
            value={value as Date | undefined}
            onChange={onChange as (date: Date | undefined) => void}
            placeholder={filter.placeholder}
          />
        </div>
      );

    case "daterange":
      return (
        <div className="space-y-1.5">
          <Label htmlFor={`filter-${filter.key}`} className="text-sm">
            {filter.label}
          </Label>
          <DateRangePicker
            value={value as { from: Date | undefined; to: Date | undefined } | undefined}
            onChange={onChange as (range: { from: Date | undefined; to: Date | undefined }) => void}
            placeholder={filter.placeholder}
          />
        </div>
      );

    case "text":
    default:
      return (
        <div className="space-y-1.5">
          <Label htmlFor={`filter-${filter.key}`} className="text-sm">
            {filter.label}
          </Label>
          <Input
            id={`filter-${filter.key}`}
            type={filter.type === "number" ? "number" : "text"}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            placeholder={filter.placeholder}
          />
        </div>
      );
  }
}

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  onClear?: () => void;
  debounceMs?: number;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Buscar...",
  className,
  onClear,
  debounceMs = 300,
}: SearchInputProps) {
  void className;
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onChange(value);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [value, debounceMs, onChange]);

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-9 pr-9"
        aria-label="Buscar"
      />
      {value && onClear && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
          onClick={onClear}
          aria-label="Limpar busca"
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  showPageSize?: boolean;
  showTotal?: boolean;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 30, 50],
  showPageSize = true,
  showTotal = true,
  className,
}: PaginationProps) {
  const pages = React.useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  }, [currentPage, totalPages]);

  return (
    <nav
      className={cn(
        "flex flex-col sm:flex-row items-center justify-between gap-4 py-3 border-t border-border",
        className,
      )}
      aria-label="Paginação"
    >
      {showTotal && (
        <div className="text-sm text-muted-foreground">
          Mostrando {(currentPage - 1) * pageSize + 1} a{" "}
          {Math.min(currentPage * pageSize, totalItems)} de {totalItems} resultados
        </div>
      )}

      <div className="flex items-center gap-2">
        {showPageSize && onPageSizeChange && (
          <Select value={String(pageSize)} onValueChange={(v) => onPageSizeChange(Number(v))}>
            <SelectTrigger className="w-[100px] h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size} por página
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          aria-label="Primeira página"
        >
          <ChevronLeft className="h-4 w-4" />
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Página anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-1" role="navigation" aria-label="Páginas">
          {pages.map((page, index) =>
            page === "..." ? (
              <span key={`ellipsis-${index}`} className="px-2 text-muted-foreground">
                …
              </span>
            ) : (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => onPageChange(page as number)}
                className="h-8 w-8"
                aria-label={`Página ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page}
              </Button>
            ),
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Próxima página"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Última página"
        >
          <ChevronRight className="h-4 w-4" />
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </nav>
  );
}

export interface DatePickerProps {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  placeholder: string | undefined;
  disabled?: boolean;
  className?: string;
  id?: string;
  minDate?: Date;
  maxDate?: Date;
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Selecionar data",
  disabled = false,
  className,
  id,
  minDate,
  maxDate,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedMonth, setSelectedMonth] = React.useState(value ?? new Date());
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const daysInMonth = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(selectedMonth), { locale: ptBR });
    const end = endOfWeek(endOfMonth(selectedMonth), { locale: ptBR });
    const days: Date[] = [];
    let current = start;
    while (current <= end) {
      days.push(current);
      current = new Date(current);
      current.setDate(current.getDate() + 1);
    }
    return days;
  }, [selectedMonth]);

  const handleDayClick = (day: Date) => {
    if ((minDate && day < minDate) || (maxDate && day > maxDate)) return;
    onChange(day);
    setIsOpen(false);
  };

  const handlePrevMonth = () => setSelectedMonth(subMonths(selectedMonth, 1));
  const handleNextMonth = () => setSelectedMonth(addMonths(selectedMonth, 1));

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Input
          ref={inputRef}
          id={id}
          type="text"
          value={value ? format(value, "dd/MM/yyyy", { locale: ptBR }) : ""}
          placeholder={placeholder}
          readOnly
          onClick={() => !disabled && setIsOpen(true)}
          disabled={disabled}
          className={cn("cursor-pointer", className)}
          aria-label={placeholder}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        />
      </PopoverTrigger>
      {isOpen && !disabled && (
        <PopoverContent className="w-auto p-0" side="bottom" align="start">
          <div className="p-3 space-y-3">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevMonth}
                aria-label="Mês anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="font-medium capitalize">
                {format(selectedMonth, "MMMM yyyy", { locale: ptBR })}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNextMonth}
                aria-label="Próximo mês"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-7 gap-0 text-center text-sm">
              {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                <div key={day} className="text-xs font-medium text-muted-foreground py-1">
                  {day}
                </div>
              ))}
              {daysInMonth.map((day) => (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  disabled={
                    !isSameMonth(day, selectedMonth) ||
                    (minDate && day < minDate) ||
                    (maxDate && day > maxDate)
                  }
                  className={cn(
                    "h-8 w-8 text-sm rounded transition-colors",
                    isSameDay(day, value ?? new Date()) && "bg-primary text-primary-foreground",
                    isToday(day) && "font-bold ring-2 ring-primary",
                    !isSameMonth(day, selectedMonth) && "text-muted-foreground/50",
                    (minDate && day < minDate) || (maxDate && day > maxDate)
                      ? "text-muted-foreground/30 cursor-not-allowed"
                      : "hover:bg-accent hover:text-accent-foreground",
                  )}
                  aria-label={format(day, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                  aria-selected={isSameDay(day, value ?? new Date())}
                  aria-disabled={
                    !isSameMonth(day, selectedMonth) ||
                    (minDate && day < minDate) ||
                    (maxDate && day > maxDate)
                  }
                >
                  {format(day, "d", { locale: ptBR })}
                </button>
              ))}
            </div>
          </div>
        </PopoverContent>
      )}
    </Popover>
  );
}

export interface DateRangePickerProps {
  value: { from: Date | undefined; to: Date | undefined } | undefined;
  onChange: (range: { from: Date | undefined; to: Date | undefined }) => void;
  placeholder: string | undefined;
  disabled?: boolean;
  className?: string;
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = "Período",
  disabled = false,
  className,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [fromMonth, setFromMonth] = React.useState(value?.from ?? new Date());
  const [toMonth, setToMonth] = React.useState(value?.to ?? addMonths(new Date(), 1));
  const [hoveredDate, setHoveredDate] = React.useState<Date | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getDaysInMonth = (month: Date) => {
    const start = startOfWeek(startOfMonth(month), { locale: ptBR });
    const end = endOfWeek(endOfMonth(month), { locale: ptBR });
    const days: Date[] = [];
    let current = start;
    while (current <= end) {
      days.push(current);
      current = new Date(current);
      current.setDate(current.getDate() + 1);
    }
    return days;
  };

  const fromDays = getDaysInMonth(fromMonth);
  const toDays = getDaysInMonth(toMonth);

  const isInRange = (day: Date) => {
    if (!value?.from || !value?.to) return false;
    return day >= value.from && day <= value.to;
  };

  const isRangeStart = (day: Date) => isSameDay(day, value?.from ?? new Date());
  const isRangeEnd = (day: Date) => isSameDay(day, value?.to ?? new Date());

  const handleDayClick = (day: Date, isFrom: boolean) => {
    if (isFrom) {
      const newFrom = day;
      const newTo = value?.to && day > value.to ? day : value?.to;
      onChange({ from: newFrom, to: newTo });
      if (!newTo) {
        setToMonth(day);
      }
    } else {
      const newTo = day;
      const newFrom = value?.from && day < value.from ? day : value?.from;
      onChange({ from: newFrom, to: newTo });
      if (!newFrom) {
        setFromMonth(day);
      }
    }
    if (value?.from && value?.to) {
      setIsOpen(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Input
          ref={inputRef}
          type="text"
          value={
            value?.from && value?.to
              ? `${format(value.from, "dd/MM/yyyy", { locale: ptBR })} – ${format(value.to, "dd/MM/yyyy", { locale: ptBR })}`
              : value?.from
                ? `${format(value.from, "dd/MM/yyyy", { locale: ptBR })} –`
                : ""
          }
          placeholder={placeholder}
          readOnly
          onClick={() => !disabled && setIsOpen(true)}
          disabled={disabled}
          className={cn("cursor-pointer", className)}
          aria-label={placeholder}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        />
      </PopoverTrigger>
      {isOpen && !disabled && (
        <PopoverContent className="w-auto p-0" side="bottom" align="start">
          <div className="p-3 space-y-3 min-w-[560px]">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setFromMonth(subMonths(fromMonth, 1))}
                    aria-label="Mês anterior"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="font-medium capitalize">
                    {format(fromMonth, "MMMM yyyy", { locale: ptBR })}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setFromMonth(addMonths(fromMonth, 1))}
                    aria-label="Próximo mês"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-7 gap-0 text-center text-sm">
                  {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                    <div key={day} className="text-xs font-medium text-muted-foreground py-1">
                      {day}
                    </div>
                  ))}
                  {fromDays.map((day) => (
                    <button
                      key={`from-${day.toISOString()}`}
                      type="button"
                      onClick={() => handleDayClick(day, true)}
                      onMouseEnter={() => setHoveredDate(day)}
                      onMouseLeave={() => setHoveredDate(null)}
                      className={cn(
                        "h-8 w-8 text-sm rounded transition-colors",
                        isRangeStart(day) && "bg-primary text-primary-foreground",
                        isInRange(day) && "bg-primary/10",
                        isToday(day) && "font-bold ring-2 ring-primary",
                        !isSameMonth(day, fromMonth) && "text-muted-foreground/50",
                        "hover:bg-accent hover:text-accent-foreground",
                      )}
                      aria-label={format(day, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                      aria-selected={isRangeStart(day)}
                    >
                      {format(day, "d", { locale: ptBR })}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setToMonth(subMonths(toMonth, 1))}
                    aria-label="Mês anterior"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="font-medium capitalize">
                    {format(toMonth, "MMMM yyyy", { locale: ptBR })}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setToMonth(addMonths(toMonth, 1))}
                    aria-label="Próximo mês"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-7 gap-0 text-center text-sm">
                  {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                    <div key={day} className="text-xs font-medium text-muted-foreground py-1">
                      {day}
                    </div>
                  ))}
                  {toDays.map((day) => (
                    <button
                      key={`to-${day.toISOString()}`}
                      type="button"
                      onClick={() => handleDayClick(day, false)}
                      onMouseEnter={() => setHoveredDate(day)}
                      onMouseLeave={() => setHoveredDate(null)}
                      className={cn(
                        "h-8 w-8 text-sm rounded transition-colors",
                        isRangeEnd(day) && "bg-primary text-primary-foreground",
                        isInRange(day) && "bg-primary/10",
                        hoveredDate &&
                          day >= (value?.from ?? new Date()) &&
                          day <= hoveredDate &&
                          "bg-primary/10",
                        isToday(day) && "font-bold ring-2 ring-primary",
                        !isSameMonth(day, toMonth) && "text-muted-foreground/50",
                        "hover:bg-accent hover:text-accent-foreground",
                      )}
                      aria-label={format(day, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                      aria-selected={isRangeEnd(day)}
                    >
                      {format(day, "d", { locale: ptBR })}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onChange({ from: undefined, to: undefined });
                  setIsOpen(false);
                }}
              >
                Limpar
              </Button>
              <Button variant="outline" size="sm" onClick={() => setIsOpen(false)}>
                Fechar
              </Button>
              {value?.from && value?.to && (
                <Button size="sm" onClick={() => setIsOpen(false)}>
                  Aplicar
                </Button>
              )}
            </div>
          </div>
        </PopoverContent>
      )}
    </Popover>
  );
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn("flex flex-col items-center justify-center text-center py-12 px-4", className)}
    >
      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
        {icon || <FileText className="h-8 w-8 text-muted-foreground" />}
      </div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      {description && <p className="text-muted-foreground max-w-sm mb-4">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export interface ErrorStateProps {
  title: string;
  description?: string;
  error?: Error;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ title, description, error, onRetry, className }: ErrorStateProps) {
  return (
    <div
      className={cn("flex flex-col items-center justify-center text-center py-12 px-4", className)}
    >
      <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      {description && <p className="text-muted-foreground max-w-sm mb-4">{description}</p>}
      {error && (
        <p className="text-sm text-destructive/80 font-mono max-w-sm mb-4">{error.message}</p>
      )}
      {onRetry && (
        <Button onClick={onRetry} className="mt-4 gap-2">
          <Loader2 className="h-4 w-4" />
          Tentar novamente
        </Button>
      )}
    </div>
  );
}

export interface LoadingStateProps {
  variant?: "spinner" | "skeleton" | "dots";
  size?: "sm" | "md" | "lg";
  text?: string;
  className?: string;
}

export function LoadingState({
  variant = "spinner",
  size = "md",
  text,
  className,
}: LoadingStateProps) {
  const sizeClasses = {
    spinner: { sm: "h-6 w-6", md: "h-8 w-8", lg: "h-12 w-12" },
    dots: { sm: "h-1.5 w-1.5", md: "h-2 w-2", lg: "h-3 w-3" },
  };

  if (variant === "skeleton") {
    return (
      <div className={cn("space-y-3", className)}>
        <div className="h-4 w-3/4 animate-pulse bg-muted rounded" />
        <div className="h-4 w-1/2 animate-pulse bg-muted rounded" />
        <div className="h-4 w-1/3 animate-pulse bg-muted rounded" />
      </div>
    );
  }

  if (variant === "dots") {
    return (
      <div className={cn("flex items-center gap-1", className)}>
        <div
          className={cn(
            sizeClasses.dots[size],
            "bg-primary rounded-full animate-bounce",
            "animation-delay-0",
          )}
        />
        <div
          className={cn(
            sizeClasses.dots[size],
            "bg-primary rounded-full animate-bounce",
            "animation-delay-100",
          )}
        />
        <div
          className={cn(
            sizeClasses.dots[size],
            "bg-primary rounded-full animate-bounce",
            "animation-delay-200",
          )}
        />
        {text && <span className="ml-2 text-sm text-muted-foreground">{text}</span>}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        className={cn(
          sizeClasses.spinner[size],
          "animate-spin rounded-full border-2 border-primary border-t-transparent",
        )}
      />
      {text && <p className="text-sm text-muted-foreground">{text}</p>}
    </div>
  );
}

type StatusVariant =
  "default" | "success" | "warning" | "destructive" | "info" | "pending" | "processing";

export interface StatusBadgeProps {
  status: StatusVariant;
  label: string;
  className?: string;
  showDot?: boolean;
}

export function StatusBadge({ status, label, className, showDot = true }: StatusBadgeProps) {
  const variants: Record<
    StatusVariant,
    {
      badge: "default" | "destructive" | "outline" | "secondary" | "success" | "warning" | "info";
      dot: string;
      icon?: React.ReactNode;
    }
  > = {
    default: { badge: "default", dot: "bg-muted-foreground" },
    success: { badge: "success", dot: "bg-success", icon: <CheckCircle className="h-3 w-3" /> },
    warning: { badge: "warning", dot: "bg-warning", icon: <AlertCircle className="h-3 w-3" /> },
    destructive: {
      badge: "destructive",
      dot: "bg-destructive",
      icon: <AlertCircle className="h-3 w-3" />,
    },
    info: { badge: "info", dot: "bg-info", icon: <Info className="h-3 w-3" /> },
    pending: { badge: "secondary", dot: "bg-muted-foreground animate-pulse" },
    processing: {
      badge: "default",
      dot: "bg-primary animate-spin",
      icon: <Loader2 className="h-3 w-3 animate-spin" />,
    },
  };

  const variant = variants[status];

  return (
    <Badge variant={variant.badge} className={cn("gap-1.5", className)}>
      {showDot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", variant.dot)}
          aria-hidden="true"
        />
      )}
      {variant.icon && <span className="flex-shrink-0">{variant.icon}</span>}
      {label}
    </Badge>
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  variant?: "default" | "destructive";
  loading?: boolean;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  onConfirm,
  variant = "destructive",
  loading = false,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {cancelLabel}
          </Button>
          <Button variant={variant} onClick={onConfirm} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {confirmLabel}
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export interface ToastProps {
  title: string;
  description?: string;
  variant?: "default" | "success" | "warning" | "destructive" | "info";
  duration?: number;
  onClose?: () => void;
  action?: React.ReactNode;
}

export function Toast({
  title,
  description,
  variant = "default",
  duration = 5000,
  onClose,
  action,
}: ToastProps) {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const variants = {
    default: "bg-background border-border",
    success: "bg-success/10 border-success/30",
    warning: "bg-warning/10 border-warning/30",
    destructive: "bg-destructive/10 border-destructive/30",
    info: "bg-info/10 border-info/30",
  };

  const icons = {
    default: <Info className="h-5 w-5" />,
    success: <CheckCircle className="h-5 w-5" />,
    warning: <AlertCircle className="h-5 w-5" />,
    destructive: <AlertCircle className="h-5 w-5" />,
    info: <Info className="h-5 w-5" />,
  };

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50 flex items-start gap-3 p-4 rounded-lg border shadow-lg min-w-[300px] max-w-md animate-in slide-in-from-right",
        variants[variant],
      )}
      role="alert"
      aria-live="polite"
    >
      <div className={cn("flex-shrink-0", variant !== "default" && `text-${variant}`)}>
        {icons[variant]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{title}</p>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
        {action && <div className="mt-2">{action}</div>}
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6"
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        aria-label="Fechar notificação"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  date: Date;
  icon?: React.ReactNode;
  variant?: "default" | "success" | "warning" | "destructive" | "info";
  link?: { label: string; href: string };
}

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
  reverse?: boolean;
}

export function Timeline({ items, className, reverse = false }: TimelineProps) {
  const sortedItems = React.useMemo(
    () =>
      [...items].sort((a, b) =>
        reverse ? b.date.getTime() - a.date.getTime() : a.date.getTime() - b.date.getTime(),
      ),
    [items, reverse],
  );

  return (
    <div className={cn("relative", className)}>
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
      <div className="relative pl-14 space-y-8" role="list" aria-label="Linha do tempo">
        {sortedItems.map((item, _index) => (
          <div key={item.id} className="relative" role="listitem">
            <div
              className="absolute left-6 top-1 w-3 h-3 rounded-full border-2 border-background z-10"
              style={{ backgroundColor: "hsl(var(--color-border))" }}
            />
            <div
              className="absolute left-5 top-0 w-5 h-5 rounded-full border-2 z-10 flex items-center justify-center"
              style={{ borderColor: "hsl(var(--color-border))" }}
            >
              {item.icon || <div className="w-2 h-2 rounded-full bg-primary" />}
            </div>
            <div className="ml-4">
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{item.title}</h4>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">
                      {format(item.date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                    </span>
                  </div>
                  {item.description && (
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  )}
                  {item.link && (
                    <a
                      href={item.link.href}
                      className="mt-2 text-sm text-primary hover:underline inline-flex items-center gap-1"
                    >
                      {item.link.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface DescriptionListProps {
  items: Array<{
    label: string;
    value: React.ReactNode;
    hint?: string;
  }>;
  className?: string;
  layout?: "horizontal" | "vertical";
}

export function DescriptionList({ items, className, layout = "horizontal" }: DescriptionListProps) {
  return (
    <dl className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <div
          key={index}
          className={cn("flex flex-wrap gap-2", layout === "horizontal" && "items-baseline")}
        >
          <dt
            className={cn(
              "text-sm font-medium text-muted-foreground shrink-0",
              layout === "horizontal" && "w-48",
            )}
          >
            {item.label}
          </dt>
          <dd className={cn("text-sm text-foreground flex-1", layout === "horizontal" && "")}>
            {item.value}
          </dd>
          {item.hint && (
            <dd
              className={cn("text-xs text-muted-foreground", layout === "horizontal" && "w-full")}
            >
              {item.hint}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
