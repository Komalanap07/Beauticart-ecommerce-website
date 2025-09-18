import React from "react";
import { products } from "../allproduct";

function Dress() {
const clothingProducts = products.filter(product =>
  product.categories.includes("Clothing")
);

  return (
    <div className="flex flex-wrap justify-around mt-50 ">
      {products.map((e) => {
        return (
          <div className="h-fit pb-3 w-[250px] rounded-xl  mb-10 hover:shadow-2xl">
            <img
             src={e.img}
              className="h-80 pl-2 pr-2 w-full "
            />
           <div className=" pl-2 flex flex-col gap-1 pt-1"> <h1 className="text-sm mt-1 text-zinc-700">{e.name}</h1>
            <div className="price flex gap-4">
              <p className="text-md font-bold">Rs.{e.newPrice}</p>
              <p className="text-md ">
                <s>Rs.{e.oldPrice}</s>
              </p>
              <button className="bg-pink-200 p-2 rounded-xl text-sm font-semibold">Add to Cart</button>
            </div>
           </div>
          </div>
        );
      })}
    </div>
  );
}

export default Dress;
