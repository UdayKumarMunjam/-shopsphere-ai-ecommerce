import express from "express";

import {
  register,
  login,
  logout,
  getProfile,
} from "../controllers/auth.controller.js";

import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

// Public Routes
router.post("/register", register);
router.post("/login", login);

// Protected Routes
router.post("/logout", protectRoute, logout);
router.get("/profile", protectRoute, getProfile);

export default router;