import express from "express";

import { askAI } from "../controllers/ai.controller.js";

import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

router.post(
  "/chat",
  protectRoute,
  askAI
);

export default router;