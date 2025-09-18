import React from "react";

function Productcard(props) {
  console.log(props)
  return (
    <div className="h-fit pb-3 w-[230px] rounded-xl mb-10 hover:shadow-2xl transition duration-300">
      <img
        src={props.img}
        alt={props.name}
        className="h-80 w-full object-cover rounded-t-xl"
      />
      <div className="pl-2 pr-2 flex flex-col gap-1 pt-2">
        <h1 className="text-sm mt-1 text-zinc-700 font-medium">{props.name}</h1>

        <div className="price flex items-center gap-2">
          <p className="text-md font-bold text-pink-600">
            Rs.{props.newPrice}
          </p>
          <p className="text-md text-gray-500">
            <s>Rs.{props.oldPrice}</s>
          </p>
           <button className="mt-2 bg-pink-200 p-2 rounded-xl text-sm font-semibold hover:bg-pink-300 transition">
          Add to Cart
        </button>
        </div>

       
      </div>
    </div>
  );
}

export default Productcard;
