import { z } from "zod";

export const criteriaSchema = z.object({
  weight: z.number(),
});

export type CriteriaRequest = z.infer<typeof criteriaSchema>;
