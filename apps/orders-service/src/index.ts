import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import orderRouter from "./routes/order.route.js";
import { Request, Response, NextFunction } from "express";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3002",
      "http://localhost:3003",
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use(clerkMiddleware());

app.get("/api/v1/health", (_req, res) => {
  return res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.use("/api/v1/orders", orderRouter);

app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  const code = err?.code as string | undefined;
  if (code === "P2025") {
    return res.status(404).json({ message: "Record not found" });
  }
  if (code === "P2002") {
    return res.status(409).json({ message: "A record with this value already exists" });
  }
  if (code === "P2003") {
    return res.status(400).json({ message: "Invalid reference" });
  }
  return res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

app.listen(8001, () => {
  console.log("Orders service is running on port 8001");
});
