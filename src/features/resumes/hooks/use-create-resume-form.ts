import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  type CreateResumeValues,
  createResumeSchema,
} from "@/features/resumes/schemas/create-resume-schema";

type UseCreateResumeFormOptions = {
  onSuccess?: () => void;
};

export const useCreateResumeForm = ({
  onSuccess,
}: UseCreateResumeFormOptions = {}) => {
  const form = useForm<CreateResumeValues>({
    resolver: zodResolver(createResumeSchema),
    defaultValues: { name: "" },
  });

  // TODO: criar o currículo na API e navegar para /resumes/[id].
  const onSubmit = form.handleSubmit(async () => {
    onSuccess?.();
    form.reset();
  });

  return { form, onSubmit };
};
