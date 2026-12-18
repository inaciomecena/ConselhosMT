"use client";

import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { ScrollArea } from "../ui/scroll-area";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  Building,
  User,
  Shield,
  ChevronLeft,
  LogOut,
  Settings,
} from "lucide-react";

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)}
    {...props}
  >
    {children}
    <NavigationMenuViewport />
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("group flex flex-1 list-none items-center justify-center space-x-1", className)}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(
      "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
      className,
    )}
    {...props}
  >
    {children}
    <NavigationMenuIndicator />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      "left-0 top-0 w-full data-[motion=from-start]:animate-enter-from-left data-[motion=from-end]:animate-enter-from-right data-[motion=to-start]:animate-leave-to-left data-[motion=to-end]:animate-leave-to-right",
      className,
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <div className={cn("absolute left-0 top-full flex justify-center")}>
    <NavigationMenuPrimitive.Viewport
      className={cn(
        "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border border-border bg-background text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90",
        className,
      )}
      ref={ref}
      {...props}
    />
  </div>
));
NavigationMenuViewport.displayName = NavigationMenuPrimitive.Viewport.displayName;

const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Indicator
    ref={ref}
    className={cn(
      "data-[visible=true]:pointer-events-none data-[visible=true]:opacity-100 data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 flex h-3.5 items-center justify-center overflow-hidden text-primary data-[orientation=vertical]:h-1.5 data-[orientation=vertical]:rotate-90",
      className,
    )}
    {...props}
  >
    <div className="flex h-full w-full items-center" style={{ transform: "rotate(45deg)" }}>
      <ChevronDown className="h-2.5 w-2.5" />
    </div>
  </NavigationMenuPrimitive.Indicator>
));
NavigationMenuIndicator.displayName = NavigationMenuPrimitive.Indicator.displayName;

export interface NavItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string;
  badgeVariant?:
    "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info";
  children?: NavItem[];
  onClick?: () => void;
  disabled?: boolean;
}

export interface NavigationMenuProps {
  items: NavItem[];
  className?: string;
  _orientation?: "horizontal" | "vertical";
}

export function NavigationMenuComponent({
  items,
  className,
  _orientation = "horizontal",
}: NavigationMenuProps) {
  return (
    <NavigationMenu className={cn(className)}>
      <NavigationMenuList>
        {items.map((item) => (
          <NavigationMenuItem key={item.label}>
            {item.children ? (
              <>
                <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:grid-cols-4">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <NavigationMenuLink
                          href={child.href}
                          onClick={child.onClick}
                          className={cn(
                            "group flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none",
                            child.disabled && "opacity-50 pointer-events-none",
                          )}
                        >
                          {child.icon && <span className="h-4 w-4">{child.icon}</span>}
                          {child.label}
                          {child.badge && (
                            <Badge variant={child.badgeVariant ?? "default"} className="ml-auto">
                              {child.badge}
                            </Badge>
                          )}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                href={item.href}
                onClick={item.onClick}
                className={cn(
                  "group flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                  item.disabled && "opacity-50 pointer-events-none",
                )}
              >
                {item.icon && <span className="h-4 w-4">{item.icon}</span>}
                {item.label}
                {item.badge && (
                  <Badge variant={item.badgeVariant ?? "default"} className="ml-auto">
                    {item.badge}
                  </Badge>
                )}
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export interface Council {
  id: string;
  name: string;
  slug: string;
  type: "estadual" | "municipal";
  abbreviation?: string;
}

export interface CouncilSwitcherProps {
  councils: Council[];
  currentCouncilId?: string;
  onChange: (councilId: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function CouncilSwitcher({
  councils,
  currentCouncilId,
  onChange,
  placeholder = "Selecionar conselho",
  className,
  disabled = false,
}: CouncilSwitcherProps) {
  const currentCouncil = councils.find((c) => c.id === currentCouncilId);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={cn("w-full justify-between gap-2 h-10", className)}
          disabled={disabled}
        >
          <div className="flex items-center gap-2 flex-1 truncate">
            <Building className="h-4 w-4 text-muted-foreground" />
            <span className="truncate font-medium">{currentCouncil?.name ?? placeholder}</span>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 max-h-96">
        <DropdownMenuLabel className="font-medium">Conselhos disponíveis</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <ScrollArea className="h-96">
          <div className="space-y-1 p-1">
            {councils.map((council) => (
              <DropdownMenuItem
                key={council.id}
                onSelect={() => onChange(council.id)}
                className={cn(
                  "flex items-center gap-2 px-2 py-1.5",
                  council.id === currentCouncilId && "bg-primary/10 text-primary",
                )}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{council.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{council.type}</p>
                </div>
                {council.id === currentCouncilId && (
                  <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                )}
              </DropdownMenuItem>
            ))}
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export interface UserMenuProps {
  user: {
    name: string;
    email: string;
    avatar?: string;
    role?: string;
  };
  items?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: "default" | "destructive";
  }>;
  className?: string;
}

export function UserMenu({ user, items = [], className }: UserMenuProps) {
  const defaultItems = [
    { label: "Meu perfil", icon: <User className="h-4 w-4" />, onClick: () => {} },
    { label: "Configurações", icon: <Settings className="h-4 w-4" />, onClick: () => {} },
    {
      label: "Sair",
      icon: <LogOut className="h-4 w-4" />,
      onClick: () => {},
      variant: "destructive" as const,
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className={cn("relative h-10 w-10 rounded-full", className)}>
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            {user.role && (
              <Badge variant="outline" className="mt-1 w-fit text-xs">
                {user.role}
              </Badge>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {[...defaultItems, ...items].map((item, index) => (
          <DropdownMenuItem
            key={`${item.label}-${index}`}
            onSelect={item.onClick}
            className={cn(
              "flex items-center gap-2",
              item.variant === "destructive" && "text-destructive focus:text-destructive",
            )}
          >
            {item.icon}
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: Array<{
    label: string;
    href?: string;
    icon?: React.ReactNode;
    badge?: string;
    onClick?: () => void;
    children?: Array<{
      label: string;
      href?: string;
      onClick?: () => void;
    }>;
  }>;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  className?: string;
  footer?: React.ReactNode;
}

export function Sidebar({
  isOpen,
  onClose,
  items,
  collapsed = false,
  onToggleCollapse,
  className,
  footer,
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen border-r border-border bg-card transition-all duration-200 flex flex-col",
          collapsed ? "w-16" : "w-64",
          className,
        )}
        aria-label="Navegação lateral"
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          {!collapsed && <span className="font-semibold text-lg">Conselhos MT</span>}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="h-8 w-8"
            aria-label={collapsed ? "Expandir menu" : "Colapsar menu"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        <ScrollArea className="flex-1 py-4">
          <nav className={cn("px-2", collapsed && "px-1")} aria-label="Menu principal">
            <ul className="space-y-1" role="list">
              {items.map((item, index) => (
                <li key={`${item.label}-${index}`}>
                  {item.children && !collapsed ? (
                    <CollapsibleNavItem item={item} />
                  ) : (
                    <NavLink item={item} collapsed={collapsed} onClick={item.onClick} />
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </ScrollArea>

        <div className="border-t border-border p-4">
          {footer || (
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Conselhos MT</p>
                  <p className="text-xs text-muted-foreground">v0.1.0</p>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function CollapsibleNavItem({ item }: { item: SidebarProps["items"][0] | undefined }) {
  const [isOpen, setIsOpen] = React.useState(false);

  if (!item) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
          "group",
        )}
        aria-expanded={isOpen}
      >
        {item.icon && <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>}
        <span className="truncate">{item.label}</span>
        <ChevronRight
          className={cn(
            "ml-auto h-4 w-4 text-muted-foreground transition-transform",
            isOpen && "rotate-90",
          )}
        />
      </button>
      {isOpen && (
        <ul className="mt-1 ml-8 space-y-1 border-l border-border/50 pl-3" role="list">
          {item.children?.map((child, childIndex) => (
            <li key={`${child.label}-${childIndex}`}>
              <NavLink item={child} collapsed={false} onClick={child.onClick} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function NavLink({
  item,
  collapsed,
  onClick,
}: {
  item: SidebarProps["items"][0];
  collapsed: boolean;
  onClick: (() => void) | undefined;
}) {
  const handleClick = () => {
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
        collapsed && "justify-center",
        item.badge && "relative",
      )}
    >
      {item.icon && (
        <span className={cn("h-5 w-5 flex-shrink-0", collapsed && "mx-auto")}>{item.icon}</span>
      )}
      {!collapsed && <span className="truncate">{item.label}</span>}
      {!collapsed && item.badge && (
        <Badge variant="secondary" className="ml-auto">
          {item.badge}
        </Badge>
      )}
    </button>
  );
}

export interface MobileNavigationProps {
  items: SidebarProps["items"];
  onClose: () => void;
  currentPath?: string;
  className?: string;
}

export function MobileNavigation({
  items,
  onClose,
  currentPath,
  className,
}: MobileNavigationProps) {
  void className;
  return (
    <Sheet open={true} onOpenChange={onClose}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="p-4 border-b border-border">
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1">
          <nav className="p-4" aria-label="Navegação mobile">
            <ul className="space-y-1" role="list">
              {items.map((item, index) => (
                <li key={`${item.label}-${index}`}>
                  {item.children ? (
                    <CollapsibleNavItem item={item} />
                  ) : (
                    <button
                      onClick={() => {
                        onClose();
                        item.onClick?.();
                      }}
                      className={cn(
                        "flex items-center gap-3 w-full px-3 py-3 rounded-md text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                        currentPath === item.href && "bg-primary/10 text-primary",
                      )}
                    >
                      {item.icon && <span className="h-5 w-5">{item.icon}</span>}
                      <span>{item.label}</span>
                      {item.badge && (
                        <Badge variant="secondary" className="ml-auto">
                          {item.badge}
                        </Badge>
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  breadcrumb?: Array<{ label: string; href?: string }>;
  className?: string;
}

export function PageHeader({ title, description, action, breadcrumb, className }: PageHeaderProps) {
  return (
    <header className={cn("space-y-4 py-4 border-b border-border", className)}>
      {breadcrumb && (
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex items-center gap-2">
            {breadcrumb.map((item, index) => (
              <li key={item.label} className="flex items-center gap-2">
                {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="font-medium text-foreground">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h1>
          {description && <p className="mt-1 text-muted-foreground">{description}</p>}
        </div>
        {action && <div className="flex items-center gap-2">{action}</div>}
      </div>
    </header>
  );
}

export interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, description, action, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4",
        className,
      )}
    >
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
  NavigationMenuIndicator,
};
