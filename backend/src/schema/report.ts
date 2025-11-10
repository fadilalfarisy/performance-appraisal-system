import { z } from "zod";

export const reportSchema = z.object({
  employee: z.array(z.string()),
  department: z.string(),
});

export const statusSchema = z.object({
  status: z.string(),
});

export type ReportRequest = z.infer<typeof reportSchema>;
export type statusRequest = z.infer<typeof statusSchema>;
