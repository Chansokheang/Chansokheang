import express from "express";
import cors from "cors";
import morgan from "morgan";
import booksRouter from "./routes/books";
import borrowersRouter from "./routes/borrowers";
import lendingRouter from "./routes/lending";
import dashboardRouter from "./routes/dashboard";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  return res.json({ status: "ok" });
});

app.use("/api/books", booksRouter);
app.use("/api/borrowers", borrowersRouter);
app.use("/api/lending", lendingRouter);
app.use("/api/dashboard", dashboardRouter);

app.use(errorHandler);

export default app;
