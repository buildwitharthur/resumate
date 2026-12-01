"use client";

import { ArrowDown, ArrowUp, Ellipsis, Plus, Trash2, type LucideIcon } from "lucide-react";
import { type AnimationEvent, type ComponentType, useRef, useState } from "react";
import {
  type FieldArrayPath,
  type FieldPath,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/primitives/accordion";
import { Button } from "@/shared/components/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/primitives/dropdown-menu";
import { SectionTitle } from "@/shared/components/ui/section-title";
import { cn } from "@/shared/lib/cn";

type ListKey = "experiences" | "educations" | "courses" | "skills";
type ListItem<K extends ListKey> = ResumeContentData[K][number];

export type MultipleSectionConfig<K extends ListKey> = {
  /** Lista do formulário: content.<formKey>. */
  formKey: K;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Ex.: "Adicionar experiência". */
  addLabel: string;
  /** Título do card enquanto o item não tem nome. Ex.: "Nova experiência". */
  untitledLabel: string;
  /** Item vazio, com um id novo. */
  createItem: () => ListItem<K>;
  /** Linhas do card fechado. */
  getTitle: (item: ListItem<K>) => string;
  getDescription: (item: ListItem<K>) => string;
  /** Campos de um item, montados a partir do índice. */
  fields: ComponentType<{ index: number }>;
};

/**
 * Lista editável do currículo: um card recolhível por item, um aberto por vez.
 * Os campos ficam dentro do card, então a folha atualiza enquanto se digita.
 */
export const MultipleSection = <K extends ListKey>({
  config,
}: {
  config: MultipleSectionConfig<K>;
}) => {
  const { control } = useFormContext<ResumeData>();
  const name: FieldArrayPath<ResumeData> = `content.${config.formKey}`;
  // keyName próprio porque os itens já têm um `id`.
  const { fields, append, remove, move } = useFieldArray({ control, name, keyName: "fieldKey" });
  // Card aberto, pelo id do item (estável ao reordenar).
  const [openId, setOpenId] = useState("");

  const addItem = () => {
    const item = config.createItem();
    append(item);
    setOpenId(item.id);
  };

  return (
    <section className="flex flex-col gap-5">
      <SectionTitle icon={config.icon} title={config.title} description={config.description} />

      {fields.length > 0 && (
        <Accordion
          type="single"
          collapsible
          value={openId}
          onValueChange={setOpenId}
          className="flex flex-col gap-2"
        >
          {fields.map((field, index) => (
            <ItemCard
              key={field.fieldKey}
              id={field.id}
              index={index}
              config={config}
              canMoveUp={index > 0}
              canMoveDown={index < fields.length - 1}
              onMove={(offset) => move(index, index + offset)}
              onRemove={() => remove(index)}
            />
          ))}
        </Accordion>
      )}

      <AddButton label={config.addLabel} onClick={addItem} />
    </section>
  );
};

type ItemCardProps<K extends ListKey> = {
  id: string;
  index: number;
  config: MultipleSectionConfig<K>;
  canMoveUp: boolean;
  canMoveDown: boolean;
  /** -1 sobe, +1 desce. */
  onMove: (offset: -1 | 1) => void;
  onRemove: () => void;
};

const ItemCard = <K extends ListKey>({ id, index, config, ...menuProps }: ItemCardProps<K>) => {
  const ref = useRef<HTMLDivElement>(null);
  const item = useWatch<ResumeData>({
    name: `content.${config.formKey}.${index}` as FieldPath<ResumeData>,
  }) as ListItem<K> | undefined;

  // Entre remover um item e o card desmontar, o índice pode não existir mais.
  if (!item) return null;

  const title = config.getTitle(item).trim();
  const description = config.getDescription(item).trim();
  const label = title || config.untitledLabel;
  const Fields = config.fields;

  // Depois de abrir, traz o card inteiro para a área visível do painel.
  const revealWhenOpen = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.currentTarget.dataset.state === "open") {
      ref.current?.scrollIntoView({ block: "nearest" });
    }
  };

  return (
    <AccordionItem ref={ref} value={id}>
      <AccordionTrigger actions={<ItemMenu label={label} {...menuProps} />}>
        <span className={cn("block truncate text-sm font-medium", !title && "text-muted")}>
          {label}
        </span>
        {description && <span className="block truncate text-xs text-muted">{description}</span>}
      </AccordionTrigger>

      <AccordionContent onAnimationEnd={revealWhenOpen}>
        <Fields index={index} />
      </AccordionContent>
    </AccordionItem>
  );
};

type ItemMenuProps = Pick<ItemCardProps<ListKey>, "canMoveUp" | "canMoveDown" | "onMove" | "onRemove"> & {
  label: string;
};

const ItemMenu = ({ label, canMoveUp, canMoveDown, onMove, onRemove }: ItemMenuProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label={`Opções de ${label}`}>
        <Ellipsis aria-hidden />
      </Button>
    </DropdownMenuTrigger>

    <DropdownMenuContent align="end">
      <DropdownMenuItem disabled={!canMoveUp} onSelect={() => onMove(-1)}>
        <ArrowUp aria-hidden />
        Mover para cima
      </DropdownMenuItem>
      <DropdownMenuItem disabled={!canMoveDown} onSelect={() => onMove(1)}>
        <ArrowDown aria-hidden />
        Mover para baixo
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        onSelect={onRemove}
        className="data-highlighted:bg-danger-600/10 data-highlighted:text-danger-600"
      >
        <Trash2 aria-hidden />
        Remover
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

const AddButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "flex h-control-md w-full cursor-pointer items-center justify-center gap-2 rounded-lg",
      "border border-dashed border-strong text-sm font-medium text-secondary",
      "transition-[background-color,border-color,color]",
      "hover:border-brand hover:bg-brand-subtle hover:text-brand",
    )}
  >
    <Plus aria-hidden className="size-icon-sm" />
    {label}
  </button>
);
