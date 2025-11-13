import express from "express";
import { createRecipe, getAllRecipes, getRecipeById } from "../controllers/recipe.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getAllRecipes);
router.get("/:id", getRecipeById);
router.post("/", requireAuth, createRecipe); // protect adding new recipe

export default router;
