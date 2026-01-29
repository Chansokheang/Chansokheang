import { Router } from "express";
import { bookSchema, bookUpdateSchema } from "../../shared/schemas/book";
import {
  createBookHandler,
  deleteBookHandler,
  getBook,
  getBooks,
  updateBookHandler,
} from "../controllers/bookController";
import { validate } from "../middleware/validate";
import { parseCsv, toCsv } from "../utils/csv";
import { prisma } from "../services/prisma";

const router = Router();

router.get("/", getBooks);
router.get("/export", async (_req, res) => {
  const books = await prisma.book.findMany({ orderBy: { createdAt: "desc" } });
  const records = books.map((book) => ({
    title: book.title,
    author: book.author,
    isbn: book.isbn ?? "",
    category: book.category,
    language: book.language,
    publisher: book.publisher ?? "",
    publishYear: book.publishYear,
    pages: book.pages ?? "",
    format: book.format,
    tags: Array.isArray(book.tags) ? book.tags.join("|") : "",
    description: book.description ?? "",
    coverImage: book.coverImage ?? "",
    status: book.status,
    rating: book.rating ?? "",
    notes: book.notes ?? "",
  }));

  const csv = toCsv(records);
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=books.csv");
  return res.send(csv);
});

router.post("/import", async (req, res) => {
  if (!req.body?.csv) {
    return res.status(400).json({ error: "CSV payload required" });
  }
  const rows = parseCsv<Record<string, string>>(req.body.csv);
  const created = [];
  for (const row of rows) {
    const parsed = bookSchema.safeParse({
      title: row.title,
      author: row.author,
      isbn: row.isbn || null,
      category: row.category,
      language: row.language,
      publisher: row.publisher || null,
      publishYear: Number(row.publishYear),
      pages: row.pages ? Number(row.pages) : null,
      format: row.format,
      tags: row.tags ? row.tags.split("|") : [],
      description: row.description || null,
      coverImage: row.coverImage || null,
      status: row.status,
      rating: row.rating ? Number(row.rating) : null,
      notes: row.notes || null,
    });

    if (!parsed.success) {
      return res.status(400).json({ error: "ValidationError", details: parsed.error.flatten() });
    }
    const book = await prisma.book.create({
      data: {
        ...parsed.data,
        tags: parsed.data.tags ?? [],
        tagsText: parsed.data.tags?.join(",").toLowerCase() ?? "",
      },
    });
    created.push(book);
  }
  return res.status(201).json({ data: created, meta: { total: created.length } });
});

router.get("/:id", getBook);
router.post("/", validate(bookSchema), createBookHandler);
router.patch("/:id", validate(bookUpdateSchema), updateBookHandler);
router.delete("/:id", deleteBookHandler);

export default router;
