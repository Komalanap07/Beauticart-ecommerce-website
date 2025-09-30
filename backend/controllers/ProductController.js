import Product from "../models/product.js";
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
export const createProduct = async (req, res) => {
  try {
    const { name, categories, oldPrice, newPrice } = req.body;
    if (!req.file)
      return res.status(400).json({
        message: "Product image is required",
      });
    const categoriesArray = categories.includes(",")
      ? categories.split(",").map((e) => e.trim())
      : [categories];
    const newProduct = new Product({
      name,
      categories: categoriesArray,
      oldPrice,
      newPrice,
      img: `http://localhost:5000/images/${req.file.filename}`,
    });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
