import { prisma } from "./prisma";
import type {
  LendingBorrowInput,
  LendingReturnInput,
} from "../../shared/schemas/lending";

export const borrowBook = async (input: LendingBorrowInput) => {
  const book = await prisma.book.findUnique({ where: { id: input.bookId } });
  if (!book) {
    throw new Error("Book not found");
  }
  if (book.status === "borrowed") {
    throw new Error("Book is already borrowed");
  }

  const borrower = await prisma.borrower.findUnique({
    where: { id: input.borrowerId },
  });
  if (!borrower) {
    throw new Error("Borrower not found");
  }

  const borrowedAt = input.borrowedAt ? new Date(input.borrowedAt) : new Date();

  const lending = await prisma.lendingRecord.create({
    data: {
      bookId: input.bookId,
      borrowerId: input.borrowerId,
      borrowedAt,
      dueAt: new Date(input.dueAt),
    },
  });

  await prisma.book.update({
    where: { id: input.bookId },
    data: { status: "borrowed" },
  });

  return lending;
};

export const returnBook = async (input: LendingReturnInput) => {
  const lending = await prisma.lendingRecord.findUnique({
    where: { id: input.lendingId },
  });
  if (!lending) {
    throw new Error("Lending record not found");
  }
  if (lending.returnedAt) {
    throw new Error("Book already returned");
  }

  const returnedAt = input.returnedAt ? new Date(input.returnedAt) : new Date();

  const updated = await prisma.lendingRecord.update({
    where: { id: input.lendingId },
    data: { returnedAt },
  });

  await prisma.book.update({
    where: { id: lending.bookId },
    data: { status: "available" },
  });

  return updated;
};

export const listLendings = async (active: boolean) => {
  return prisma.lendingRecord.findMany({
    where: active ? { returnedAt: null } : undefined,
    orderBy: { borrowedAt: "desc" },
    include: { book: true, borrower: true },
  });
};

export const overdueLendings = async () => {
  const now = new Date();
  return prisma.lendingRecord.findMany({
    where: {
      returnedAt: null,
      dueAt: { lt: now },
    },
    include: { book: true, borrower: true },
  });
};
