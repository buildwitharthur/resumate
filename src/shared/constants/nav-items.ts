import { FileText, type LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { label: "Currículos", href: "/resumes", icon: FileText },
];

/** Item ativo: rota exata ou qualquer sub-rota (ex.: /resumes/123). */
export const isNavItemActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);
