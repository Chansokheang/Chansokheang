import type { Request, Response } from "express";
import {
  createBorrower,
  deleteBorrower,
  getBorrowerById,
  listBorrowers,
  updateBorrower,
} from "../services/borrowerService";

export const getBorrowers = async (_req: Request, res: Response) => {
  const borrowers = await listBorrowers();
  return res.json({ data: borrowers, meta: { total: borrowers.length } });
};

export const getBorrower = async (req: Request, res: Response) => {
  const borrower = await getBorrowerById(req.params.id);
  if (!borrower) {
    return res.status(404).json({ error: "NotFound" });
  }
  return res.json({ data: borrower });
};

export const createBorrowerHandler = async (req: Request, res: Response) => {
  const created = await createBorrower(req.body);
  return res.status(201).json({ data: created });
};

export const updateBorrowerHandler = async (req: Request, res: Response) => {
  const updated = await updateBorrower(req.params.id, req.body);
  return res.json({ data: updated });
};

export const deleteBorrowerHandler = async (req: Request, res: Response) => {
  await deleteBorrower(req.params.id);
  return res.status(204).send();
};
