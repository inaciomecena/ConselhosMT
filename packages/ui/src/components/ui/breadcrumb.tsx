"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";

interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: Array<{
    label: string;
    href?: string;
    isCurrentPage?: boolean;
  }>;
}

export function Breadcrumb({ items, className, ...props }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Navegação estrutural"
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    >
      <ol className="flex items-center gap-1.5" role="list">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            )}
            {item.href && !item.isCurrentPage ? (
              <a
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ) : (
              <span
                className={cn(
                  "text-sm font-medium",
                  item.isCurrentPage ? "text-foreground" : "text-muted-foreground",
                )}
                aria-current={item.isCurrentPage ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface BreadcrumbWithHomeProps extends Omit<BreadcrumbProps, "items"> {
  items: Array<{
    label: string;
    href?: string;
    isCurrentPage?: boolean;
  }>;
  homeHref?: string;
  homeLabel?: string;
}

export function BreadcrumbWithHome({
  items,
  homeHref = "/",
  homeLabel = "Início",
  className,
  ...props
}: BreadcrumbWithHomeProps) {
  return (
    <Breadcrumb
      items={[{ label: homeLabel, href: homeHref }, ...items]}
      className={className}
      {...props}
    />
  );
}
