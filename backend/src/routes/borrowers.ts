import { Router } from "express";
import { borrowerSchema, borrowerUpdateSchema } from "../../shared/schemas/borrower";
import {
  createBorrowerHandler,
  deleteBorrowerHandler,
  getBorrower,
  getBorrowers,
  updateBorrowerHandler,
} from "../controllers/borrowerController";
import { validate } from "../middleware/validate";

const router = Router();

router.get("/", getBorrowers);
router.get("/:id", getBorrower);
router.post("/", validate(borrowerSchema), createBorrowerHandler);
router.patch("/:id", validate(borrowerUpdateSchema), updateBorrowerHandler);
router.delete("/:id", deleteBorrowerHandler);

export default router;
