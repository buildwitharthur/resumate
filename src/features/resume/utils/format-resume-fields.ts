/** Máscara "MM/AAAA" enquanto se digita: só números, barra depois do mês. */
export const formatMonthYear = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 6);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

/** Ano com até 4 dígitos. */
export const formatYear = (value: string) => value.replace(/\D/g, "").slice(0, 4);

/** "03/2022 - Atual", "01/2019 - 02/2022", "03/2022" ou "" quando não há datas. */
export const formatPeriod = (
  { startDate, endDate, current }: Pick<ResumeExperienceData, "startDate" | "endDate" | "current">,
  separator = " - ",
) => [startDate, current ? "Atual" : endDate].filter(Boolean).join(separator);

/** true quando ao menos um dos textos tem conteúdo além de espaços. */
export const hasText = (...values: (string | undefined)[]) =>
  values.some((value) => Boolean(value?.trim()));
