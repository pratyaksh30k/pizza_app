import express from "express";
import Ingredients from "../models/ingredient.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const ingredients = await Ingredients.find();
    res.status(200).json({
      message: "Data fetched successfully",
      data: ingredients,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error,
    });
  }
});

export default router;