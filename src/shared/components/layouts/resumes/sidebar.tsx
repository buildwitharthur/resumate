import Link from "next/link";
import { Logo } from "@/shared/components/ui/logo";
import { SidebarNav } from "./sidebar-nav";
import { type User, UserMenu } from "./user-menu";

type SidebarProps = {
  user: User;
};

/** Placa de grafite: os sulcos dividem logo, navegação e conta. */
export const Sidebar = ({ user }: SidebarProps) => {
  return (
    <aside className="sk-graphite sticky top-0 hidden h-dvh w-sidebar shrink-0 flex-col shadow-sk-plate md:flex">
      <div className="sk-groove-b flex h-header items-center px-6">
        <Link href="/resumes" aria-label="Resumate — ir para Currículos" className="rounded-sm">
          <Logo tone="dark" className="h-7" priority />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>

      <div className="sk-groove-t p-3">
        <UserMenu user={user} />
      </div>
    </aside>
  );
};
