import { z } from "zod";

export const createResumeSchema = z.object({
  name: z.string().trim().min(1, "Informe um nome para o currículo."),
});

export type CreateResumeValues = z.infer<typeof createResumeSchema>;
