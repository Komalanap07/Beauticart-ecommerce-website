import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [menu, setMenu] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // check token on load
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // true if token exists
  }, []);

  // logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/auth");
  };

  // scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  let hr = <hr className="border-none mt-1 h-[2px] rounded-2xl bg-pink-500" />;

  return (
    <div
      className={`flex justify-between items-center h-[80px] w-full px-8 fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? "backdrop-blur-lg bg-white/70 shadow-md" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="logo" className="h-[100px]" />
      </div>

      {/* Menu */}
      <ul className="flex gap-20 font-semibold cursor-pointer">
        <li onClick={() => setMenu("home")}>
          <Link to="/">Home</Link> {menu === "home" && hr}
        </li>
        <li onClick={() => setMenu("newarr")}>
          <Link to="/newarr">New Arrivals</Link> {menu === "newarr" && hr}
        </li>
        <li onClick={() => setMenu("cloth")}>
          <Link to="/clothing">Clothing</Link> {menu === "cloth" && hr}
        </li>
        <li onClick={() => setMenu("accessories")}>
          <Link to="/accessories">Accessories</Link>{" "}
          {menu === "accessories" && hr}
        </li>
        <li onClick={() => setMenu("beauty")}>
          <Link to="/beauty">Beauty</Link> {menu === "beauty" && hr}
        </li>
    

      {/* Right side buttons */}
      <div className="flex gap-6 items-center">
        {/* Add Product visible only when logged in */}
        {isLoggedIn && (
          <Link to="/add-product">
            <button className="h-[30px] w-[130px] px-1 text-white py-1 rounded-2xl bg-pink-500  font-semibold text-sm border">
              + Add Product
            </button>
          </Link>
        )}

        {/* Login / Logout */}
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="h-[30px] w-[80px] px-3 rounded-2xl border"
          >
            Logout
          </button>
        ) : (
          <li onClick={()=>setMenu("auth")}>
          <Link to="/auth">
            <button className="h-[30px] w-[80px] px-3 rounded-2xl border">
              Login
            </button>
          </Link>  {menu === "auth" && hr}</li>
        )}

       <li onClick={()=>setMenu("cart")} typeof="none">
         <Link to="/cart">
          <i className="fa-solid fa-cart-shopping text-2xl mr-3"></i>
        </Link>
        {menu === "cart" && hr}

       </li>
       
      </div>  </ul>
    </div>
  );
}

export default Navbar;
