import type { Request, Response } from "express";
import {
  borrowBook,
  listLendings,
  overdueLendings,
  returnBook,
} from "../services/lendingService";

export const borrowBookHandler = async (req: Request, res: Response) => {
  try {
    const lending = await borrowBook(req.body);
    return res.status(201).json({ data: lending });
  } catch (error) {
    return res.status(400).json({ error: (error as Error).message });
  }
};

export const returnBookHandler = async (req: Request, res: Response) => {
  try {
    const lending = await returnBook(req.body);
    return res.json({ data: lending });
  } catch (error) {
    return res.status(400).json({ error: (error as Error).message });
  }
};

export const listLendingHandler = async (req: Request, res: Response) => {
  const active = req.query.active === "true";
  const lendings = await listLendings(active);
  return res.json({ data: lendings, meta: { total: lendings.length } });
};

export const overdueHandler = async (_req: Request, res: Response) => {
  const overdue = await overdueLendings();
  return res.json({ data: overdue, meta: { total: overdue.length } });
};
