import { Router } from "express";
import { shouldBeUser } from "../middleware/authMiddleware.js";
import {
  getOrders,
  getOrdersAll,
  getOrder,
  createOrder,
} from "../controllers/order.controller.js";

const router: Router = Router();

router.get("/all", getOrdersAll);
router.get("/", shouldBeUser, getOrders);
router.get("/:id", shouldBeUser, getOrder);
router.post("/", shouldBeUser, createOrder);

export default router;
