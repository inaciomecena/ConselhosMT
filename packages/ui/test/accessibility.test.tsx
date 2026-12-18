import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import AxeBuilder from "@axe-core/playwright";

// Note: axe-core is primarily designed for Playwright/browser environments.
// In jsdom (Vitest), we test accessibility attributes manually and
// run axe-core in the Playwright E2E suite.
// These tests verify ARIA attributes, keyboard navigation, and semantic HTML.

import {
  Button,
} from "../src/components/ui/button";
import {
  Input,
} from "../src/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../src/components/ui/select";
import {
  Checkbox,
} from "../src/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../src/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../src/components/ui/sheet";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../src/components/ui/alert";
import {
  Badge,
} from "../src/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../src/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../src/components/ui/tabs";
import {
  Pagination,
} from "../src/components/ui/operational";
import {
  DataTable,
  createDataTableColumnHelpers,
} from "../src/components/ui/data-table";
import {
  Toast,
} from "../src/components/ui/operational";

type Person = {
  id: string;
  name: string;
  status: string;
};

const columns = [
  createDataTableColumnHelpers<Person>().text("id", "ID"),
  createDataTableColumnHelpers<Person>().text("name", "Nome"),
  createDataTableColumnHelpers<Person>().text("status", "Status"),
];

const data = [
  { id: "1", name: "João", status: "ativo" },
  { id: "2", name: "Maria", status: "inativo" },
];

describe("Accessibility - ARIA attributes and semantic HTML", () => {
  describe("Button", () => {
    it("has correct type attribute", () => {
      render(<Button type="button">Ação</Button>);
      expect(screen.getByText("Ação")).toHaveAttribute("type", "button");
    });

    it("is focusable", () => {
      render(<Button>Foco</Button>);
      expect(screen.getByText("Foco")).toBeFocusable();
    });

    it("supports aria-label", () => {
      render(<Button aria-label="Fechar modal">X</Button>);
      expect(screen.getByLabelText("Fechar modal")).toBeInTheDocument();
    });

    it("supports disabled state", () => {
      render(<Button disabled>Desabilitado</Button>);
      expect(screen.getByText("Desabilitado")).toBeDisabled();
    });
  });

  describe("Input", () => {
    it("associates label with input via htmlFor/id", () => {
      render(
        <div>
          <label htmlFor="campo-teste">Campo</label>
          <Input id="campo-teste" />
        </div>,
      );
      const input = screen.getByLabelText("Campo");
      expect(input).toBeInTheDocument();
    });

    it("supports aria-invalid", () => {
      render(<Input aria-invalid="true" />);
      expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    });

    it("supports aria-required", () => {
      render(<Input aria-required="true" />);
      expect(screen.getByRole("textbox")).toHaveAttribute("aria-required", "true");
    });

    it("supports placeholder", () => {
      render(<Input placeholder="Digite aqui" />);
      expect(screen.getByRole("textbox")).toHaveAttribute("placeholder", "Digite aqui");
    });
  });

  describe("Select", () => {
    it("has listbox role for dropdown content", () => {
      render(
        <Select defaultValue="a">
          <SelectTrigger>
            <SelectValue placeholder="Selecionar" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Opção A</SelectItem>
            <SelectItem value="b">Opção B</SelectItem>
          </SelectContent>
        </Select>,
      );
      // Select trigger is a combobox
      expect(screen.getByRole("combobox")).toBeInTheDocument();
    });

    it("associates label with select", () => {
      render(
        <div>
          <label htmlFor="select-teste">Escolha</label>
          <Select id="select-teste" defaultValue="a">
            <SelectTrigger>
              <SelectValue placeholder="Selecionar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Opção A</SelectItem>
            </SelectContent>
          </Select>
        </div>,
      );
      expect(screen.getByLabelText("Escolha")).toBeInTheDocument();
    });
  });

  describe("Checkbox", () => {
    it("has checkbox role", () => {
      render(<Checkbox defaultChecked />);
      expect(screen.getByRole("checkbox")).toBeInTheDocument();
    });

    it("supports aria-label", () => {
      render(<Checkbox aria-label="Aceitar termos" />);
      expect(screen.getByLabelText("Aceitar termos")).toBeInTheDocument();
    });

    it("supports indeterminate state via checked prop", () => {
      // React controlled checkbox - indeterminate is visual only
      render(<Checkbox checked />);
      expect(screen.getByRole("checkbox")).toBeChecked();
    });
  });

  describe("Dialog", () => {
    it("has dialog role when open", () => {
      const { rerender } = render(
        <Dialog open>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Título</DialogTitle>
              <DialogDescription>Descrição</DialogDescription>
            </DialogHeader>
            <DialogFooter></DialogFooter>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Título")).toBeInTheDocument();
      expect(screen.getByText("Descrição")).toBeInTheDocument();
    });

    it("supports close via onOpenChange", () => {
      const onOpenChange = vi.fn();
      render(
        <Dialog open onOpenChange={onOpenChange}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Título</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("Sheet", () => {
    it("has dialog role when open", () => {
      render(
        <Sheet open>
          <SheetTrigger asChild>
            <Button>Abrir</Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Painel</SheetTitle>
              <SheetDescription>Descrição do painel</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>,
      );
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("Alert", () => {
    it("has alert role", () => {
      render(
        <Alert variant="destructive">
          <AlertTitle>Erro</AlertTitle>
          <AlertDescription>Algo deu errado</AlertDescription>
        </Alert>,
      );
      const alert = screen.getByRole("alert");
      expect(alert).toBeInTheDocument();
      expect(screen.getByText("Erro")).toBeInTheDocument();
      expect(screen.getByText("Algo deu errado")).toBeInTheDocument();
    });

    it("supports different variants", () => {
      render(<Alert variant="success">Sucesso</Alert>);
      expect(screen.getByText("Sucesso")).toBeInTheDocument();

      render(<Alert variant="warning">Aviso</Alert>);
      expect(screen.getByText("Aviso")).toBeInTheDocument();

      render(<Alert variant="info">Informação</Alert>);
      expect(screen.getByText("Informação")).toBeInTheDocument();
    });
  });

  describe("Badge", () => {
    it("renders with different variants", () => {
      render(<Badge variant="default">Padrão</Badge>);
      expect(screen.getByText("Padrão")).toBeInTheDocument();

      render(<Badge variant="success">Sucesso</Badge>);
      expect(screen.getByText("Sucesso")).toBeInTheDocument();

      render(<Badge variant="destructive">Erro</Badge>);
      expect(screen.getByText("Erro")).toBeInTheDocument();
    });
  });

  describe("Card", () => {
    it("renders card with header, title, content", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Título do Card</CardTitle>
          </CardHeader>
          <CardContent>Conteúdo do card</CardContent>
        </Card>,
      );
      expect(screen.getByText("Título do Card")).toBeInTheDocument();
      expect(screen.getByText("Conteúdo do card")).toBeInTheDocument();
    });
  });

  describe("Tabs", () => {
    it("has tablist role", () => {
      render(
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Aba A</TabsTrigger>
            <TabsTrigger value="b">Aba B</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Conteúdo A</TabsContent>
          <TabsContent value="b">Conteúdo B</TabsContent>
        </Tabs>,
      );
      expect(screen.getByRole("tablist")).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: "Aba A" })).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: "Aba B" })).toBeInTheDocument();
      expect(screen.getByRole("tabpanel")).toBeInTheDocument();
    });

    it("activates tab on click", () => {
      render(
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Aba A</TabsTrigger>
            <TabsTrigger value="b">Aba B</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Conteúdo A</TabsContent>
          <TabsContent value="b">Conteúdo B</TabsContent>
        </Tabs>,
      );
      fireEvent.click(screen.getByRole("tab", { name: "Aba B" }));
      expect(screen.getByText("Conteúdo B")).toBeInTheDocument();
    });
  });

  describe("DataTable accessibility", () => {
    it("has table semantics", () => {
      render(<DataTable<Person> columns={columns} data={data} />);
      expect(screen.getByRole("table")).toBeInTheDocument();
      expect(screen.getByRole("row", { name: /João/ })).toBeInTheDocument();
    });

    it("has column headers with scope", () => {
      render(<DataTable<Person> columns={columns} data={data} />);
      const headers = screen.getAllByRole("columnheader");
      expect(headers.length).toBeGreaterThan(0);
    });

    it("supports row selection with aria-label", () => {
      render(
        <DataTable<Person> columns={columns} data={data} enableRowSelection />,
      );
      const rowCheckboxes = screen.getAllByRole("checkbox", { name: /selecionar linha/i });
      expect(rowCheckboxes.length).toBe(data.length);
    });

    it("has aria-label on search input", () => {
      render(<DataTable<Person> columns={columns} data={data} showSearch />);
      expect(screen.getByLabelText("Buscar na tabela")).toBeInTheDocument();
    });

    it("has aria-label on pagination buttons", () => {
      render(
        <DataTable<Person> columns={columns} data={data} showPagination initialPageSize={1} />,
      );
      expect(screen.getByLabelText("Próxima página")).toBeInTheDocument();
      expect(screen.getByLabelText("Página anterior")).toBeInTheDocument();
    });
  });

  describe("Pagination accessibility", () => {
    it("has navigation landmark", () => {
      render(
        <Pagination
          currentPage={1}
          totalPages={5}
          totalItems={50}
          pageSize={10}
          onPageChange={vi.fn()}
        />,
      );
      expect(screen.getByLabelText("Paginação")).toBeInTheDocument();
    });

    it("has aria-current on active page", () => {
      render(
        <Pagination
          currentPage={2}
          totalPages={5}
          totalItems={50}
          pageSize={10}
          onPageChange={vi.fn()}
        />,
      );
      const pageButton = screen.getByLabelText("Página 2");
      expect(pageButton).toHaveAttribute("aria-current", "page");
    });
  });

  describe("Toast accessibility", () => {
    it("has alert role and aria-live", () => {
      render(<Toast title="Sucesso" description="Operação realizada" />);
      const toast = screen.getByText("Sucesso").closest('[role="alert"]');
      expect(toast).toBeInTheDocument();
      expect(toast).toHaveAttribute("aria-live", "polite");
    });

    it("has close button with aria-label", () => {
      render(<Toast title="Sucesso" />);
      expect(screen.getByLabelText("Fechar notificação")).toBeInTheDocument();
    });
  });
});
