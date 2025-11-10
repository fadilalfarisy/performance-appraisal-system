import { z } from "zod";

export const assessmentSchema = z.object({
  report_id: z.string(),
  NIP: z.string(),
  criteria_1: z.number(),
  criteria_2: z.number(),
  criteria_3: z.number(),
  criteria_4: z.number(),
  criteria_5: z.number(),
  criteria_6: z.number(),
});

export type AssessmentRequest = z.infer<typeof assessmentSchema>;
