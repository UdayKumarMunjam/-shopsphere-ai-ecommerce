import express from "express";

import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";

import protectRoute from "../middleware/protectRoute.js";
import adminOnly from "../middleware/adminOnly.js";

const router = express.Router();

router.post(
  "/",
  protectRoute,
  createOrder
);

router.get(
  "/my-orders",
  protectRoute,
  getMyOrders
);

router.get(
  "/:id",
  protectRoute,
  getOrderById
);

router.get(
  "/admin/all",
  protectRoute,
  adminOnly,
  getAllOrders
);

router.put(
  "/admin/:id",
  protectRoute,
  adminOnly,
  updateOrderStatus
);

export default router;