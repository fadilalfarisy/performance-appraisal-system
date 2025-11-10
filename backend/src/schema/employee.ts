import { z } from "zod";

const contractSchema = z
  .object({
    duration: z.tuple([z.string(), z.string()]),
  })
  .transform((item) => [
    item.duration[0].slice(0, 19).replace("T", " "),
    item.duration[1].slice(0, 19).replace("T", " "),
  ]);

export const employeeSchema = z.object({
  NIP: z.string(),
  full_name: z.string(),
  gender: z.string(),
  birth_date: z
    .string()
    .datetime()
    .transform((value) => value.slice(0, 19).replace("T", " ")),
  address: z.string(),
  position: z.string(),
  department: z.string(),
  contract: z.array(contractSchema).optional(),
});

export type EmployeeRequest = z.infer<typeof employeeSchema>;
