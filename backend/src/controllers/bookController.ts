import type { Request, Response } from "express";
import { bookFilterSchema } from "../../shared/schemas/book";
import {
  createBook,
  deleteBook,
  getBookById,
  listBooks,
  updateBook,
} from "../services/bookService";

export const getBooks = async (req: Request, res: Response) => {
  const parsed = bookFilterSchema.safeParse({
    ...req.query,
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 20,
    minRating: req.query.minRating ? Number(req.query.minRating) : undefined,
    maxRating: req.query.maxRating ? Number(req.query.maxRating) : undefined,
    minYear: req.query.minYear ? Number(req.query.minYear) : undefined,
    maxYear: req.query.maxYear ? Number(req.query.maxYear) : undefined,
  });

  if (!parsed.success) {
    return res.status(400).json({
      error: "ValidationError",
      details: parsed.error.flatten(),
    });
  }

  const { page, limit, ...filters } = parsed.data;
  const { items, total } = await listBooks({
    ...filters,
    page: page ?? 1,
    limit: limit ?? 20,
  });

  return res.json({
    data: items,
    meta: { page: page ?? 1, limit: limit ?? 20, total },
  });
};

export const getBook = async (req: Request, res: Response) => {
  const book = await getBookById(req.params.id);
  if (!book) {
    return res.status(404).json({ error: "NotFound" });
  }
  return res.json({ data: book });
};

export const createBookHandler = async (req: Request, res: Response) => {
  const created = await createBook(req.body);
  return res.status(201).json({ data: created });
};

export const updateBookHandler = async (req: Request, res: Response) => {
  try {
    const updated = await updateBook(req.params.id, req.body);
    return res.json({ data: updated });
  } catch (error) {
    return res.status(400).json({ error: (error as Error).message });
  }
};

export const deleteBookHandler = async (req: Request, res: Response) => {
  await deleteBook(req.params.id);
  return res.status(204).send();
};
