import type { Request, Response } from "express";
import { dashboardSummary } from "../services/bookService";

export const getDashboard = async (_req: Request, res: Response) => {
  const summary = await dashboardSummary();
  return res.json({ data: summary });
};
