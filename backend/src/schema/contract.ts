import { z } from "zod";

export const contractSchema = z.object({
  start_contract: z
    .string()
    .datetime()
    .transform((value) => value.slice(0, 19).replace("T", " ")),
  end_contract: z
    .string()
    .datetime()
    .transform((value) => value.slice(0, 19).replace("T", " ")),
  employee_NIP: z.string().optional(),
});

export type ContractRequest = z.infer<typeof contractSchema>;
