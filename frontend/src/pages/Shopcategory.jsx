import React from "react";
import { products } from "../allproduct";
import Productcard from "./Productcard";

function Shopcategory({ category }) {
  // Filter products by category (since categories is an array in your product data)
const filteredProducts = products.filter((item) =>
  item.categories.some(
    (cat) => cat.toLowerCase() === category.toLowerCase()
  )
);



  return (
    <div className="">
      {/* Header */}
      {/* <div className="flex justify-between items-center mb-6">
        <p>
          <span className="font-semibold">{filteredProducts.length}</span> items found in{" "}
          <span className="capitalize font-semibold">{category}</span>
        </p>
        <div className="sort cursor-pointer text-gray-600">Sort by ...</div>
      </div> */}

      {/* Products Grid */}
      <div className="flex flex-wrap justify-around mt-25">
        {filteredProducts.map((item) => (
          <Productcard
            key={item.id}
            id={item.id}
            name={item.name}
            img={item.img}
            newPrice={item.newPrice}
            oldPrice={item.oldPrice}
          />
        ))}
      </div>
    </div>
  );
}

export default Shopcategory;
