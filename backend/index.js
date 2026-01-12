import express from "express";
import cors from "cors";
import connectDb from "./db/db.js";
import pizzaRoutes from "./routes/pizza.route.js";
import ingredientRoutes from "./routes/ingredient.route.js";
import dotenv from "dotenv";

dotenv.config({path:"./.env"});
const app = express();
connectDb();

app.use(cors());
app.use(express.json());

app.use("/api/pizzas", pizzaRoutes);
app.use("/api/ingredients", ingredientRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});