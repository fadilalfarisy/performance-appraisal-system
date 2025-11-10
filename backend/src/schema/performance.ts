import { z } from "zod";

export const performanceSchema = z.object({
  employee_NIP: z.string(),
  quantity: z.number(),
  quality: z.number(),
  discipline: z.number(),
  production_target: z.number(),
  date_performance: z
    .string()
    .datetime()
    .transform((value) => value.slice(0, 19).replace("T", " ")),
  running_instruction: z.string().optional().nullable(),
  responsibility: z.string().optional().nullable(),
  religiousity: z.string().optional().nullable(),
});

export type PerformanceRequest = z.infer<typeof performanceSchema>;
