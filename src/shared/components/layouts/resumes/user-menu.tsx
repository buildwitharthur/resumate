"use client";

import { ChevronsUpDown, LogOut } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
} from "@/shared/components/ui/primitives/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/primitives/dropdown-menu";
import { cn } from "@/shared/lib/cn";
import { getInitials } from "@/shared/utils/get-initials";

export type User = {
  name: string;
  email: string;
};

type UserMenuProps = {
  user: User;
  onSignOut?: () => void;
};

export const UserMenu = ({ user, onSignOut }: UserMenuProps) => {
  return (
    <DropdownMenu>
      {/* Tecla de grafite: afunda enquanto o menu está aberto. */}
      <DropdownMenuTrigger
        className={cn(
          "sk-key flex w-full items-center gap-3 rounded-lg p-2 text-left shadow-sk-key",
          "transition-[box-shadow,translate] duration-(--duration-normal)",
          "hover:[--sk-key-top:var(--sk-key-top-hover)] active:translate-y-px",
          "data-[state=open]:sk-key-pressed data-[state=open]:translate-y-px data-[state=open]:shadow-sk-key-pressed",
        )}
      >
        <Avatar className="shadow-sk-socket">
          <AvatarFallback className="sk-enamel text-on-sidebar shadow-sk-coin">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>

        <span className="sk-engrave min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-on-sidebar">
            {user.name}
          </span>
          <span className="block truncate text-xs text-on-sidebar-muted">
            {user.email}
          </span>
        </span>

        <ChevronsUpDown
          aria-hidden
          className="size-icon-sm shrink-0 text-on-sidebar-muted"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="top"
        align="start"
        aria-label="Conta"
        className="sk-paper w-(--radix-dropdown-menu-trigger-width) shadow-sk-raised"
      >
        <DropdownMenuLabel>
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem onSelect={onSignOut}>
          <LogOut aria-hidden strokeWidth={1.75} />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
