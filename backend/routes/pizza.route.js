import express from "express";
import Pizza from "../models/pizza.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.status(200).json({
      message: "Data fetched successfully",
      data: pizzas,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error,
    });
  }
});

export default router;
