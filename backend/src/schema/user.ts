import { z } from "zod";

export const userSchema = z.object({
  username: z.string(),
  password: z
    .string()
    .optional()
    .transform((value) => (value == "" ? undefined : value)),
  role: z.string(),
});

export type UserRequest = z.infer<typeof userSchema>;
