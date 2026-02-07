import { Request, Response } from "express";
import { prisma, PrismaTypes } from "@repo/product-db";

export const createProduct = async (req: Request, res: Response) => {
  const product = await prisma.product.create({ data: req.body });
  res.status(201).json(product);
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updatedProduct = await prisma.product.update({
    where: { id: Number(id) },
    data: req.body,
  });
  return res.status(200).json(updatedProduct);
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deletedProduct = await prisma.product.delete({
    where: { id: Number(id) },
  });
  return res.status(200).json(deletedProduct);
};

export const getProducts = async (req: Request, res: Response) => {
  const { sort, category, search, limit } = req.query;

  const orderBy = (() => {
    switch (sort) {
      case "asc":
        return { price: PrismaTypes.SortOrder.asc };
      case "desc":
        return { price: PrismaTypes.SortOrder.desc };
      case "oldest":
        return { createdAt: PrismaTypes.SortOrder.asc };
      default:
        return { createdAt: PrismaTypes.SortOrder.desc };
    }
  })();

  const where: Record<string, unknown> = {};
  if (category) where.category = { slug: category as string };
  if (search) where.name = { contains: search as string, mode: "insensitive" };

  const products = await prisma.product.findMany({
    where: Object.keys(where).length > 0 ? where : undefined,
    orderBy,
    take: limit ? Number(limit) : undefined,
  });

  res.status(200).json(products);
};

export const getProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await prisma.product.findUnique({
    where: { id: Number(id) },
  });
  if (!product) return res.status(404).json({ message: "Product not found" });
  return res.status(200).json(product);
};
