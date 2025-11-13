// src/routes/user.routes.js
import express from "express";
import { getMe, updateProfile } from "../controllers/user.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

// GET /api/users/me
router.get("/me", requireAuth, getMe);

// PATCH /api/users/me
router.patch("/me", requireAuth, updateProfile);

export default router;
