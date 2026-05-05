import { z } from "zod";

export const createQuizSchema = z.object({
  title: z.string().min(1),
  questions: z.array(
    z.object({
      type: z.enum(["BOOLEAN", "INPUT", "CHECKBOX"]),
      title: z.string().min(1),
      options: z.array(z.string()).optional(),
      order: z.number().int().nonnegative(),
    }),
  ),
});
