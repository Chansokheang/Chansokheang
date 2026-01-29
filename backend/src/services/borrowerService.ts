import { prisma } from "./prisma";
import type { BorrowerInput, BorrowerUpdateInput } from "../../shared/schemas/borrower";

export const listBorrowers = async () => {
  return prisma.borrower.findMany({ orderBy: { createdAt: "desc" } });
};

export const getBorrowerById = async (id: string) => {
  return prisma.borrower.findUnique({
    where: { id },
    include: { lendings: { include: { book: true } } },
  });
};

export const createBorrower = async (input: BorrowerInput) => {
  return prisma.borrower.create({ data: input });
};

export const updateBorrower = async (id: string, input: BorrowerUpdateInput) => {
  return prisma.borrower.update({ where: { id }, data: input });
};

export const deleteBorrower = async (id: string) => {
  return prisma.borrower.delete({ where: { id } });
};
