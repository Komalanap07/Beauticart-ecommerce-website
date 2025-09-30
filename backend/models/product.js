import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  img: { type: String, required: true },
  categories: { type: [String], required: true },
  newPrice: { type: Number, required: true },
  oldPrice: { type: Number }, // optional
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Product", productSchema);
