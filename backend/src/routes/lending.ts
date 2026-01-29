import { Router } from "express";
import {
  lendingBorrowSchema,
  lendingReturnSchema,
} from "../../shared/schemas/lending";
import {
  borrowBookHandler,
  listLendingHandler,
  overdueHandler,
  returnBookHandler,
} from "../controllers/lendingController";
import { validate } from "../middleware/validate";

const router = Router();

router.post("/borrow", validate(lendingBorrowSchema), borrowBookHandler);
router.post("/return", validate(lendingReturnSchema), returnBookHandler);
router.get("/", listLendingHandler);
router.get("/overdue", overdueHandler);

export default router;
