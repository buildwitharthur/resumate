"use client";

import { type ReactNode, useState } from "react";
import { FormProvider } from "react-hook-form";
import { useCreateResumeForm } from "@/features/resumes/hooks/use-create-resume-form";
import { InputField } from "@/shared/components/ui/fields/input-field";
import { SubmitButton } from "@/shared/components/ui/fields/submit-button";
import { Button } from "@/shared/components/ui/primitives/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/primitives/dialog";

type CreateResumeFormProps = {
  onSuccess: () => void;
};

const CreateResumeForm = ({ onSuccess }: CreateResumeFormProps) => {
  const { form, onSubmit } = useCreateResumeForm({ onSuccess });

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <InputField
          name="name"
          label="Nome"
          placeholder="Ex.: Currículo Frontend"
          autoFocus
        />

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancelar
            </Button>
          </DialogClose>
          <SubmitButton>Criar</SubmitButton>
        </DialogFooter>
      </form>
    </FormProvider>
  );
};

type CreateResumeDialogProps = {
  /** Elemento que abre o dialog (renderizado com asChild). */
  trigger: ReactNode;
};

export const CreateResumeDialog = ({ trigger }: CreateResumeDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Criar currículo</DialogTitle>
          <DialogDescription>
            Dê um nome para identificar o seu currículo.
          </DialogDescription>
        </DialogHeader>

        <CreateResumeForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};
