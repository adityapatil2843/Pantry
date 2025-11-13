import Recipe from "../models/recipe.model.js";
import cloudinary from "cloudinary";

// Optional Cloudinary setup
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
  cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

// POST /api/recipes  (Protected)
export const createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, image } = req.body;

    if (!title || !description || !ingredients) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    let imageUrl = "";
    // If base64 image is provided and cloudinary configured
    if (image && image.startsWith("data:") && cloudinary.v2.config().cloud_name) {
      const upload = await cloudinary.v2.uploader.upload(image, {
        folder: "pantry/recipes",
      });
      imageUrl = upload.secure_url;
    } else if (image) {
      imageUrl = image;
    }

    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      image: imageUrl,
      createdBy: req.user?._id || null,
    });

    res.status(201).json({
      message: "Recipe created successfully",
      recipe,
    });
  } catch (err) {
    console.error("Create recipe error:", err);
    res.status(500).json({ error: "Server error while creating recipe" });
  }
};

// GET /api/recipes
export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().populate("createdBy", "name userName");
    res.json(recipes);
  } catch (err) {
    console.error("Get recipes error:", err);
    res.status(500).json({ error: "Server error fetching recipes" });
  }
};

// GET /api/recipes/:id
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate("createdBy", "name userName");
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    console.error("Get recipe error:", err);
    res.status(500).json({ error: "Server error fetching recipe" });
  }
};
