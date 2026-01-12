import mongoose from "mongoose";

const pizzaSchema = new mongoose.Schema({
  id: String,
  type: String,
  price: Number,
  name: String,
  image: String,
  description: String,
  ingredients: Array,
  topping: Array
},{
    collection: "Pizza"
});

const Pizza = mongoose.model("Pizza", pizzaSchema);

export default Pizza;
