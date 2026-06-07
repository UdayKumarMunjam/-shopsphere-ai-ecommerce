import express from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import protectRoute from "../middleware/protectRoute.js";
import adminOnly from "../middleware/adminOnly.js";

const router = express.Router();

router.get("/", getProducts);

router.get("/:id", getProductById);

router.post(
  "/",
  protectRoute,
  adminOnly,
  createProduct
);

router.put(
  "/:id",
  protectRoute,
  adminOnly,
  updateProduct
);

router.delete(
  "/:id",
  protectRoute,
  adminOnly,
  deleteProduct
);

export default router;