import { z } from "zod";

const dateString = z.string().min(1, "Date is required");

export const lendingBorrowSchema = z.object({
  bookId: z.string().uuid(),
  borrowerId: z.string().uuid(),
  borrowedAt: dateString.optional(),
  dueAt: dateString,
});

export const lendingReturnSchema = z.object({
  lendingId: z.string().uuid(),
  returnedAt: dateString.optional(),
});

export type LendingBorrowInput = z.infer<typeof lendingBorrowSchema>;
export type LendingReturnInput = z.infer<typeof lendingReturnSchema>;
