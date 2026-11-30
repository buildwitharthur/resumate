"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/shared/lib/cn";
import { isNavItemActive, navItems } from "../../../constants/nav-items";

/** O item da página atual fica levemente afundado, com uma luz de status acesa. */
export const SidebarNav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="flex flex-col gap-1 px-3">
      {navItems.map(({ label, href, icon: Icon }) => {
        const active = isNavItemActive(pathname, href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-control-md items-center gap-3 rounded-md px-3 text-sm font-medium transition-[color,background-color,box-shadow]",
              active
                ? "sk-well text-on-sidebar shadow-sk-well"
                : "text-on-sidebar-muted hover:bg-sidebar-hover hover:text-on-sidebar",
            )}
          >
            <Icon
              aria-hidden
              className={cn("size-icon-md shrink-0", active && "text-on-sidebar-brand")}
              strokeWidth={1.75}
            />
            <span className="min-w-0 flex-1 truncate">{label}</span>
            {active && (
              <span aria-hidden className="sk-lamp-on size-1.5 shrink-0 rounded-full shadow-sk-lamp-on" />
            )}
          </Link>
        );
      })}
    </nav>
  );
};
