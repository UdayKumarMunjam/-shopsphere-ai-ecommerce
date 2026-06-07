import express from "express";

import {
  getDashboard,
} from "../controllers/admin.controller.js";

import protectRoute from "../middleware/protectRoute.js";
import adminOnly from "../middleware/adminOnly.js";

const router =
  express.Router();

router.get(
  "/dashboard",
  protectRoute,
  adminOnly,
  getDashboard
);

export default router;