import Link from "next/link";
import { Logo } from "@/shared/components/ui/logo";
import { SidebarNav } from "./sidebar-nav";
import { type User, UserMenu } from "./user-menu";

type SidebarProps = {
  user: User;
};

export const Sidebar = ({ user }: SidebarProps) => {
  return (
    <aside className="sticky top-0 hidden h-dvh w-sidebar shrink-0 flex-col border-r border-sidebar bg-sidebar md:flex">
      <div className="flex h-header items-center border-b border-sidebar px-6">
        <Link href="/resumes" aria-label="Resumate — ir para Currículos" className="rounded-sm">
          <Logo tone="dark" className="h-7" priority />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>

      <div className="border-t border-sidebar p-3">
        <UserMenu user={user} />
      </div>
    </aside>
  );
};
