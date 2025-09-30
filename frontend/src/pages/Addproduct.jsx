import React, { useState } from "react";
import API from "../api.js"; // <-- import your axios instance

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    categories: "",
    oldPrice: "",
    newPrice: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("categories", formData.categories);
      data.append("oldPrice", formData.oldPrice);
      data.append("newPrice", formData.newPrice);
    data.append("img", image); // must match backend "img"

      // ✅ correct endpoint
   const res = await API.post("/products/add", data, {
  headers: { "Content-Type": "multipart/form-data" },
});


      setMessage("✅ Product added successfully!");
      setFormData({ name: "", categories: "", oldPrice: "", newPrice: "" });
      setImage(null);
    } catch (err) {
      console.error(err);
      setMessage("❌ Error adding product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full justify-center mt-20 pt-10 items-center min-h-screen bg-pink-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-pink-600 mb-6 text-center">
          Add New Product
        </h2>

        <label className="block mb-2 font-medium">Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />

        <label className="block mb-2 font-medium">Categories</label>
        <input
          type="text"
          name="categories"
          value={formData.categories}
          onChange={handleChange}
          placeholder="e.g. Clothing, Shoes"
          required
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />

        <label className="block mb-2 font-medium">Old Price</label>
        <input
          type="number"
          name="oldPrice"
          value={formData.oldPrice}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />

        <label className="block mb-2 font-medium">New Price</label>
        <input
          type="number"
          name="newPrice"
          value={formData.newPrice}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />

        <label className="block mb-2 font-medium">Product Image</label>
        <input
          type="file"
          onChange={handleImageChange}
          accept="image/*"
          required
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg transition"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>

        {message && (
          <p className="mt-4 text-center text-sm font-semibold text-gray-700">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default AddProduct;
