import { z } from "zod";

export const borrowerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email().optional().nullable(),
  phone: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const borrowerUpdateSchema = borrowerSchema.partial();

export type BorrowerInput = z.infer<typeof borrowerSchema>;
export type BorrowerUpdateInput = z.infer<typeof borrowerUpdateSchema>;
