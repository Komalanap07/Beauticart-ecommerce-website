import React from "react";
import home from "../assets/home.avif";
import Feauture from "./Feauture";
import fe1 from "../assets/fe1.avif";
import fe2 from "../assets/fe2.avif";
import fe3 from "../assets/fe3.avif";
import fe4 from "../assets/fe4.avif";
import fe5 from "../assets/fe5.avif";
import fe6 from "../assets/fe6.avif";
import fe7 from "../assets/fe7.avif";
import fe8 from "../assets/fe8.avif";
function Home() {
  return (
    <div className="flex w-full h-[300px] mt-30 ">
      <div className="img w-[50%] ml-10">
        <img src={home} alt="" className="rounded-xl" />
      </div>
      <div className="box w-[50%] ml-5 gap-10 flex flex-col">
        <p className="text-gray-500">Feauturesorts</p>
        <div className="flex gap-10">
          <Feauture img={fe1} title="Dresses" />
          <Feauture img={fe2} title="Tops" />
          <Feauture img={fe3} title="Bottoms" />
          <Feauture img={fe4} title="Accessories" />
        </div>
        <div className="flex gap-10">
          <Feauture img={fe7} title="Skincare" />
          <Feauture img={fe6} title="Jewellery" />
          <Feauture img={fe5} title="Cosmetics" />
          <Feauture img={fe8} title="Footwear" />
        </div>
      </div>
    </div>
  );
}

export default Home;
