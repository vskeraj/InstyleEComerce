import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import { shouldBeUser } from "./middleware/authMiddleware.js";
import productRouter from "./routes/product.route.js";
import categoryRouter from "./routes/category.route.js";
import { NextFunction } from "express";
import { Request, Response } from "express";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3002",
      "http://localhost:3003",
    ],
    credentials: true,
  }),
);

app.use(express.json());
app.use(clerkMiddleware());

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.get("/test", shouldBeUser, (req, res) => {
  return res.status(200).json({
    message: "Product service authenticated",
    userId: req.userId,
  });
});

app.use("/api/v1/products", productRouter);
app.use("/api/v1/categories", categoryRouter);

app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
  console.error(err);

  if (err.status && err.status !== 500) {
    return res.status(err.status).json({ message: err.message || "Error" });
  }

  const code = err?.code as string | undefined;
  if (code === "P2025") {
    return res.status(404).json({ message: "Record not found" });
  }
  if (code === "P2002") {
    return res
      .status(409)
      .json({ message: "A record with this value already exists" });
  }
  if (code === "P2003") {
    return res
      .status(400)
      .json({ message: "Invalid reference (e.g. category does not exist)" });
  }

  return res.status(500).json({
    message: err.message || "Internal server error",
  });
});

app.listen(8000, () => {
  console.log("Product service is running on port 8000");
});
