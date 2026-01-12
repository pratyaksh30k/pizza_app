import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
  id: String,
  tname: String,
  price: Number,
  image: String,
},{
    collection: "Ingredients"
});

const Ingredients = mongoose.model("Ingredients", ingredientSchema);

export default Ingredients;
