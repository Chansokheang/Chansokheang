import type { Prisma } from "@prisma/client";
import { prisma } from "./prisma";
import type { BookInput, BookUpdateInput } from "../../shared/schemas/book";

const normalizeTagsText = (tags?: string[]) => {
  return tags?.join(",").toLowerCase() ?? "";
};

export const listBooks = async (filters: {
  query?: string;
  status?: string;
  category?: string;
  language?: string;
  minRating?: number;
  maxRating?: number;
  minYear?: number;
  maxYear?: number;
  sort?: string;
  page: number;
  limit: number;
}) => {
  const where: Prisma.BookWhereInput = {
    status: filters.status,
    category: filters.category,
    language: filters.language,
    rating: {
      gte: filters.minRating,
      lte: filters.maxRating,
    },
    publishYear: {
      gte: filters.minYear,
      lte: filters.maxYear,
    },
  };

  if (filters.query) {
    where.OR = [
      { title: { contains: filters.query, mode: "insensitive" } },
      { author: { contains: filters.query, mode: "insensitive" } },
      { isbn: { contains: filters.query, mode: "insensitive" } },
      { tagsText: { contains: filters.query.toLowerCase() } },
    ];
  }

  const orderBy: Prisma.BookOrderByWithRelationInput = (() => {
    switch (filters.sort) {
      case "publishYear":
        return { publishYear: "desc" };
      case "createdAt":
        return { createdAt: "desc" };
      case "rating":
        return { rating: "desc" };
      case "title":
      default:
        return { title: "asc" };
    }
  })();

  const [items, total] = await Promise.all([
    prisma.book.findMany({
      where,
      orderBy,
      skip: (filters.page - 1) * filters.limit,
      take: filters.limit,
    }),
    prisma.book.count({ where }),
  ]);

  return { items, total };
};

export const getBookById = async (id: string) => {
  return prisma.book.findUnique({
    where: { id },
    include: {
      lendings: {
        include: { borrower: true },
        orderBy: { borrowedAt: "desc" },
      },
    },
  });
};

export const createBook = async (input: BookInput) => {
  const existing = input.isbn
    ? await prisma.book.findUnique({ where: { isbn: input.isbn } })
    : null;
  if (existing) {
    throw new Error("ISBN already exists");
  }

  return prisma.book.create({
    data: {
      ...input,
      tags: input.tags ?? [],
      tagsText: normalizeTagsText(input.tags),
      rating: input.rating ? Math.round(input.rating) : null,
    },
  });
};

export const updateBook = async (id: string, input: BookUpdateInput) => {
  if (input.isbn) {
    const existing = await prisma.book.findUnique({ where: { isbn: input.isbn } });
    if (existing && existing.id !== id) {
      throw new Error("ISBN already exists");
    }
  }

  return prisma.book.update({
    where: { id },
    data: {
      ...input,
      tags: input.tags ?? undefined,
      tagsText: input.tags ? normalizeTagsText(input.tags) : undefined,
      rating: input.rating ? Math.round(input.rating) : undefined,
    },
  });
};

export const deleteBook = async (id: string) => {
  return prisma.book.delete({ where: { id } });
};

export const dashboardSummary = async () => {
  const [total, borrowed, reserved, lost] = await Promise.all([
    prisma.book.count(),
    prisma.book.count({ where: { status: "borrowed" } }),
    prisma.book.count({ where: { status: "reserved" } }),
    prisma.book.count({ where: { status: "lost" } }),
  ]);

  const available = total - borrowed - reserved - lost;

  const mostBorrowed = await prisma.lendingRecord.groupBy({
    by: ["bookId"],
    _count: { bookId: true },
    orderBy: { _count: { bookId: "desc" } },
    take: 5,
  });

  const topBooks = await prisma.book.findMany({
    where: { id: { in: mostBorrowed.map((row) => row.bookId) } },
  });

  const recentlyAdded = await prisma.book.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const monthly = await prisma.book.groupBy({
    by: ["createdAt"],
    _count: { _all: true },
  });

  return {
    counts: { total, available, borrowed, reserved, lost },
    mostBorrowed: topBooks.map((book) => {
      const count = mostBorrowed.find((row) => row.bookId === book.id);
      return { ...book, borrowCount: count?._count.bookId ?? 0 };
    }),
    recentlyAdded,
    monthly,
  };
};
