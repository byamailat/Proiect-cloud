import express from "express";
import Recipe from "../models/Recipe.js";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

const router = express.Router();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const upload = multer({
  dest: "uploads/",
});

router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find();

    res.json(recipes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    res.json(recipe);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);

    fs.unlinkSync(req.file.path);

    const recipe = await Recipe.create({
      userId: req.body.userId,
      title: req.body.title,
      description: req.body.description,
      steps: req.body.steps,
      imageUrl: result.secure_url,
    });

    res.status(201).json(recipe);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);

    res.json({
      message: "Recipe deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.put("/:id/favorite", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    const userId = req.body.userId;

    if (recipe.favorites.includes(userId)) {
      recipe.favorites = recipe.favorites.filter(
        (id) => id !== userId
      );
    } else {
      recipe.favorites.push(userId);
    }

    await recipe.save();

    res.json(recipe);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.put("/:id", upload.single("image"), async (req, res) => {
    try {
      const recipe = await Recipe.findById(req.params.id);
  
      let imageUrl = recipe.imageUrl;
  
      if (req.file) {
        const result = await cloudinary.uploader.upload(
          req.file.path
        );
  
        fs.unlinkSync(req.file.path);
  
        imageUrl = result.secure_url;
      }
  
      const updatedRecipe = await Recipe.findByIdAndUpdate(
        req.params.id,
        {
          title: req.body.title,
          description: req.body.description,
          steps: req.body.steps,
          imageUrl,
        },
        { new: true }
      );
  
      res.json(updatedRecipe);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  });
export default router;