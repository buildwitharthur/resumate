import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/*
 * Ensina o tailwind-merge os tokens customizados de globals.css,
 * para que conflitos como "shadow-sm shadow-paper" ou "h-10 h-control-md"
 * sejam resolvidos corretamente.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "md",
        "resume-name",
        "resume-headline",
        "resume-section",
        "resume-item-title",
        "resume-body",
        "resume-meta",
      ],
      shadow: [
        "paper",
        "sk-plate",
        "sk-band",
        "sk-well",
        "sk-ridge",
        "sk-key",
        "sk-key-pressed",
        "sk-lamp-off",
        "sk-lamp-on",
        "sk-coin",
        "sk-socket",
        "sk-raised",
      ],
      spacing: [
        "control-sm",
        "control-md",
        "control-lg",
        "icon-sm",
        "icon-md",
        "icon-lg",
        "header",
        "sidebar",
        "editor-form",
        "touch",
        "resume-page-width",
        "resume-page-height",
        "resume-margin-compact",
        "resume-margin-default",
        "resume-margin-relaxed",
        "resume-section",
        "resume-item",
        "resume-bullet",
      ],
      container: ["page"],
      leading: ["resume"],
    },
  },
});

/** Junta classes condicionalmente (clsx) e resolve conflitos do Tailwind (tailwind-merge). */
export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
