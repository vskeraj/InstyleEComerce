import { Request, Response } from "express";
import { prisma } from "@repo/product-db";

/** All orders (for admin dashboard). No auth - called from admin server only. */
export const getOrdersAll = async (_req: Request, res: Response) => {
  console.log("getOrdersAll");
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
  });
  return res.status(200).json(orders);
};

export const getOrders = async (req: Request, res: Response) => {
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
  return res.status(200).json(orders);
};

export const getOrder = async (req: Request, res: Response) => {
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const id = Number(req.params.id);
  if (Number.isNaN(id))
    return res.status(400).json({ message: "Invalid order id" });

  const order = await prisma.order.findFirst({
    where: { id, userId },
  });
  if (!order) return res.status(404).json({ message: "Order not found" });
  return res.status(200).json(order);
};

export const createOrder = async (req: Request, res: Response) => {
  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const body = req.body as {
    email?: string;
    items: { name: string; quantity: number; price: number }[];
    amount: number;
  };
  const { email, items, amount } = body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "items array is required" });
  }
  if (
    amount === undefined ||
    amount === null ||
    Number(amount) !== Number(amount)
  ) {
    return res.status(400).json({ message: "amount is required" });
  }

  const order = await prisma.order.create({
    data: {
      userId,
      email: email ?? "",
      amount: Number(amount),
      status: "pending",
      items: items as object,
    },
  });
  return res.status(201).json(order);
};
