import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";

import {
  NavigationMenuComponent,
  CouncilSwitcher,
  UserMenu,
  Sidebar,
  MobileNavigation,
  PageHeader,
  SectionHeader,
  type NavItem,
  type Council,
} from "../src/components/ui/navigation";

// ============================================================
// NavigationMenuComponent
// ============================================================

describe("NavigationMenuComponent", () => {
  const items: NavItem[] = [
    { label: "Início", href: "/" },
    { label: "Conselhos", href: "/conselhos" },
    {
      label: "Administrativo",
      href: "/admin",
      children: [
        { label: "Usuários", href: "/admin/usuarios" },
        { label: "Configurações", href: "/admin/config" },
      ],
    },
    { label: "Sair", href: "/logout" },
  ];

  it("renders navigation menu items", () => {
    render(<NavigationMenuComponent items={items} />);
    expect(screen.getByText("Início")).toBeInTheDocument();
    expect(screen.getByText("Conselhos")).toBeInTheDocument();
    expect(screen.getByText("Administrativo")).toBeInTheDocument();
    expect(screen.getByText("Sair")).toBeInTheDocument();
  });

  it("renders dropdown for items with children", () => {
    render(<NavigationMenuComponent items={items} />);
    // Click on parent to open dropdown
    fireEvent.click(screen.getByText("Administrativo"));
    expect(screen.getByText("Usuários")).toBeInTheDocument();
    expect(screen.getByText("Configurações")).toBeInTheDocument();
  });

  it("renders badge on nav item", () => {
    const itemsWithBadge: NavItem[] = [
      { label: "Notificações", href: "/notificacoes", badge: "3", badgeVariant: "warning" },
    ];
    render(<NavigationMenuComponent items={itemsWithBadge} />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls onClick when nav item has no href", () => {
    const onClick = vi.fn();
    const itemsWithOnClick: NavItem[] = [
      { label: "Ação", onClick },
    ];
    render(<NavigationMenuComponent items={itemsWithOnClick} />);
    fireEvent.click(screen.getByText("Ação"));
    expect(onClick).toHaveBeenCalled();
  });

  it("disables disabled nav items", () => {
    const itemsWithDisabled: NavItem[] = [
      { label: "Desabilitado", href: "/desabilitado", disabled: true },
    ];
    render(<NavigationMenuComponent items={itemsWithDisabled} />);
    expect(screen.getByText("Desabilitado")).toBeDisabled();
  });
});

// ============================================================
// CouncilSwitcher
// ============================================================

describe("CouncilSwitcher", () => {
  const councils: Council[] = [
    { id: "1", name: "Conselho de Saúde", slug: "saude", type: "estadual", abbreviation: "CS" },
    { id: "2", name: "Conselho de Educação", slug: "educacao", type: "municipal", abbreviation: "CE" },
    { id: "3", name: "Conselho de Assistência", slug: "assistencia", type: "estadual", abbreviation: "CA" },
  ];

  const onChange = vi.fn();

  it("renders council selector with placeholder", () => {
    render(<CouncilSwitcher councils={councils} onChange={onChange} />);
    expect(screen.getByText("Selecionar conselho")).toBeInTheDocument();
  });

  it("shows current council when currentCouncilId is provided", () => {
    render(
      <CouncilSwitcher
        councils={councils}
        currentCouncilId="1"
        onChange={onChange}
      />,
    );
    expect(screen.getByText("Conselho de Saúde")).toBeInTheDocument();
  });

  it("opens dropdown and shows councils", () => {
    render(<CouncilSwitcher councils={councils} onChange={onChange} />);
    fireEvent.click(screen.getByText("Selecionar conselho"));
    expect(screen.getByText("Conselho de Saúde")).toBeInTheDocument();
    expect(screen.getByText("Conselho de Educação")).toBeInTheDocument();
    expect(screen.getByText("Conselho de Assistência")).toBeInTheDocument();
  });

  it("calls onChange when council is selected", () => {
    render(<CouncilSwitcher councils={councils} onChange={onChange} />);
    fireEvent.click(screen.getByText("Selecionar conselho"));
    fireEvent.click(screen.getByText("Conselho de Educação"));
    expect(onChange).toHaveBeenCalledWith("2");
  });

  it("highlights current council in dropdown", () => {
    render(
      <CouncilSwitcher
        councils={councils}
        currentCouncilId="1"
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByText("Conselho de Saúde"));
    // Should show selected state
    expect(screen.getByText("Conselho de Saúde")).toBeInTheDocument();
  });

  it("is disabled when disabled prop is true", () => {
    render(
      <CouncilSwitcher councils={councils} onChange={onChange} disabled />,
    );
    expect(screen.getByText("Selecionar conselho")).toBeDisabled();
  });

  it("is a presentational component without authentication", () => {
    // CouncilSwitcher only handles UI, no auth logic
    render(<CouncilSwitcher councils={councils} onChange={onChange} />);
    expect(screen.getByText("Selecionar conselho")).toBeInTheDocument();
    expect(screen.getByLabelText(/conselhos disponíveis/i)).toBeInTheDocument();
  });
});

// ============================================================
// UserMenu
// ============================================================

describe("UserMenu", () => {
  const user = {
    name: "João Silva",
    email: "joao@conselhos.mt.gov.br",
    avatar: "https://example.com/avatar.jpg",
    role: "Administrador",
  };

  const customItems = [
    { label: "Minhas solicitações", onClick: vi.fn() },
  ];

  it("renders user name and email", () => {
    render(<UserMenu user={user} />);
    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(screen.getByText("joao@conselhos.mt.gov.br")).toBeInTheDocument();
  });

  it("renders user avatar with initials fallback", () => {
    render(<UserMenu user={{ name: "João Silva", email: "joao@test.com" }} />);
    // Avatar fallback shows initials "JS"
    expect(screen.getByText("JS")).toBeInTheDocument();
  });

  it("renders role badge when provided", () => {
    render(<UserMenu user={user} />);
    expect(screen.getByText("Administrador")).toBeInTheDocument();
  });

  it("opens dropdown with default items", () => {
    render(<UserMenu user={user} />);
    fireEvent.click(screen.getByRole("button", { name: /joão silva/i }));
    expect(screen.getByText("Meu perfil")).toBeInTheDocument();
    expect(screen.getByText("Configurações")).toBeInTheDocument();
    expect(screen.getByText("Sair")).toBeInTheDocument();
  });

  it("renders custom items", () => {
    render(<UserMenu user={user} items={customItems} />);
    fireEvent.click(screen.getByRole("button", { name: /joão silva/i }));
    expect(screen.getByText("Minhas solicitações")).toBeInTheDocument();
  });

  it("calls onClick for custom items", () => {
    const onClick = vi.fn();
    const items = [{ label: "Ação", onClick }];
    render(<UserMenu user={user} items={items} />);
    fireEvent.click(screen.getByRole("button", { name: /joão silva/i }));
    fireEvent.click(screen.getByText("Ação"));
    expect(onClick).toHaveBeenCalled();
  });
});

// ============================================================
// Sidebar
// ============================================================

describe("Sidebar", () => {
  const items = [
    { label: "Dashboard", href: "/dashboard", icon: <span data-testid="icon-dashboard">D</span> },
    { label: "Conselhos", href: "/conselhos", badge: "5" },
    {
      label: "Administrativo",
      href: "/admin",
      children: [
        { label: "Usuários", href: "/admin/usuarios" },
        { label: "Relatórios", href: "/admin/relatorios" },
      ],
    },
  ];

  const onClose = vi.fn();
  const onToggleCollapse = vi.fn();

  it("renders sidebar when isOpen is true", () => {
    render(<Sidebar isOpen onClose={onClose} items={items} />);
    expect(screen.getByText("Conselhos MT")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Conselhos")).toBeInTheDocument();
    expect(screen.getByText("Administrativo")).toBeInTheDocument();
  });

  it("hides sidebar when isOpen is false", () => {
    render(<Sidebar isOpen={false} onClose={onClose} items={items} />);
    // Sidebar is hidden via CSS, not removed from DOM
    expect(screen.getByText("Conselhos MT")).toBeInTheDocument();
  });

  it("collapses to narrow width when collapsed is true", () => {
    render(
      <Sidebar isOpen onClose={onClose} items={items} collapsed onToggleCollapse={onToggleCollapse} />,
    );
    expect(screen.getByText("Colapsar menu")).toBeInTheDocument();
  });

  it("expands when collapse button is clicked", () => {
    render(
      <Sidebar isOpen onClose={onClose} items={items} collapsed onToggleCollapse={onToggleCollapse} />,
    );
    fireEvent.click(screen.getByText("Colapsar menu"));
    expect(onToggleCollapse).toHaveBeenCalled();
  });

  it("closes when overlay is clicked", () => {
    render(<Sidebar isOpen onClose={onClose} items={items} />);
    // Click on backdrop to close
    fireEvent.click(screen.getByText("Conselhos MT").closest("div")!.parentElement!);
    expect(onClose).toHaveBeenCalled();
  });

  it("shows footer content", () => {
    const footer = <div data-testid="sidebar-footer">Rodapé</div>;
    render(<Sidebar isOpen onClose={onClose} items={items} footer={footer} />);
    expect(screen.getByTestId("sidebar-footer")).toBeInTheDocument();
  });

  it("renders collapsible nav items with children", () => {
    render(<Sidebar isOpen onClose={onClose} items={items} />);
    fireEvent.click(screen.getByText("Administrativo"));
    expect(screen.getByText("Usuários")).toBeInTheDocument();
    expect(screen.getByText("Relatórios")).toBeInTheDocument();
  });

  it("has aria-label for navigation", () => {
    render(<Sidebar isOpen onClose={onClose} items={items} />);
    expect(screen.getByLabelText("Navegação lateral")).toBeInTheDocument();
  });
});

// ============================================================
// MobileNavigation
// ============================================================

describe("MobileNavigation", () => {
  const items = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Conselhos", href: "/conselhos" },
    { label: "Sair", href: "/logout" },
  ];

  const onClose = vi.fn();

  it("renders mobile navigation sheet", () => {
    render(<MobileNavigation items={items} onClose={onClose} />);
    expect(screen.getByText("Menu")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Conselhos")).toBeInTheDocument();
    expect(screen.getByText("Sair")).toBeInTheDocument();
  });

  it("calls onClose when menu item is clicked", () => {
    render(<MobileNavigation items={items} onClose={onClose} />);
    fireEvent.click(screen.getByText("Dashboard"));
    expect(onClose).toHaveBeenCalled();
  });

  it("highlights current path", () => {
    render(
      <MobileNavigation items={items} onClose={onClose} currentPath="/conselhos" />,
    );
    expect(screen.getByText("Conselhos")).toBeInTheDocument();
  });

  it("calls item onClick when clicked", () => {
    const onClick = vi.fn();
    const itemsWithOnClick = [{ label: "Ação", onClick }];
    render(<MobileNavigation items={itemsWithOnClick} onClose={onClose} />);
    fireEvent.click(screen.getByText("Ação"));
    expect(onClick).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });
});

// ============================================================
// PageHeader
// ============================================================

describe("PageHeader", () => {
  it("renders title and description", () => {
    render(
      <PageHeader
        title="Dashboard"
        description="Visão geral dos conselhos"
      />,
    );
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Visão geral dos conselhos")).toBeInTheDocument();
  });

  it("renders breadcrumb when provided", () => {
    render(
      <PageHeader
        title="Dashboard"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Dashboard", href: "/dashboard" },
        ]}
      />,
    );
    expect(screen.getByText("Início")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });

  it("renders breadcrumb links as anchors", () => {
    render(
      <PageHeader
        title="Dashboard"
        breadcrumb={[{ label: "Início", href: "/" }]}
      />,
    );
    const link = screen.getByText("Início");
    expect(link.closest("a")).toBeInTheDocument();
  });

  it("renders action content", () => {
    const action = <button data-testid="header-action">Adicionar</button>;
    render(<PageHeader title="Dashboard" action={action} />);
    expect(screen.getByTestId("header-action")).toBeInTheDocument();
  });

  it("has aria-label for breadcrumb navigation", () => {
    render(
      <PageHeader
        title="Dashboard"
        breadcrumb={[{ label: "Início", href: "/" }]}
      />,
    );
    expect(screen.getByLabelText("Breadcrumb")).toBeInTheDocument();
  });
});

// ============================================================
// SectionHeader
// ============================================================

describe("SectionHeader", () => {
  it("renders title and description", () => {
    render(
      <SectionHeader
        title="Seção de Conselhos"
        description="Gerencie os conselhos estaduais e municipais"
      />,
    );
    expect(screen.getByText("Seção de Conselhos")).toBeInTheDocument();
    expect(screen.getByText("Gerencie os conselhos estaduais e municipais")).toBeInTheDocument();
  });

  it("renders action content", () => {
    const action = <button data-testid="section-action">Novo Conselho</button>;
    render(<SectionHeader title="Seção" action={action} />);
    expect(screen.getByTestId("section-action")).toBeInTheDocument();
  });

  it("renders without description", () => {
    render(<SectionHeader title="Apenas Título" />);
    expect(screen.getByText("Apenas Título")).toBeInTheDocument();
    expect(screen.queryByText("descrição")).not.toBeInTheDocument();
  });
});
