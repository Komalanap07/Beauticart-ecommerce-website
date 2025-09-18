import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Navbar() {
  const [menu, Setmenu] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  let hr = <hr className="border-none mt-1  h-[2px] rounded-2xl bg-pink-500" />;
  return (
    <div
      className={`flex justify-between items-center h-[80px] w-full px-8 fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? "backdrop-blur-lg bg-white/70 shadow-md" : "bg-transparent"
      }`}
    >
      {" "}
      <div className="logo">
        <img src={logo} alt="" className="h-[100px]" />
      </div>
      <ul typeof="none" className="flex gap-15 font-semibold cursor-pointer">
        <li
          onClick={() => {
            Setmenu("home");
          }}
        >
          <Link to="/">Home</Link> {menu == "home" ? hr : <></>}
        </li>
        <li
          onClick={() => {
            Setmenu("newarr");
          }}
        >
          <Link to='/newarr'>New Arrivals</Link> {menu == "newarr" ? hr : <></>}
        </li>
        <li
          onClick={() => {
            Setmenu("cloth");
          }}
        >
          <Link to="/clothing">Clothing</Link> {menu == "cloth" ? hr : <></>}
        </li>
        <li
          onClick={() => {
            Setmenu("accessories");
          }}
        >
          <Link to="/accessories">Accessories</Link>{" "}
          {menu == "accessories" ? hr : <></>}
        </li>
        <li
          onClick={() => {
            Setmenu("beauty");
          }}
        >
          <Link to="/beauty">Beauty</Link> {menu == "beauty" ? hr : <></>}
        </li>
      </ul>
      <div className="flex gap-12">
        <Link to="/login">
          {" "}
          <button className="h-[30px] w-[80px] pl-3 pr-3 rounded-2xl border">
            Login
          </button>
        </Link>
        <Link to="cart">
          <i className="fa-solid fa-cart-shopping text-2xl mr-3"></i>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
