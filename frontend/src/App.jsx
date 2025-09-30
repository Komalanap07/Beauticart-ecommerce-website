import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shopcategory from "./pages/Shopcategory";
import Product from "./pages/Productcard";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Offers from "./components/Offers";
import Footer from "./components/Footer";
import Authform from "./pages/Authform";
import AddProduct from "./pages/Addproduct";

function App() {
  return (
    <div className="flex flex-col justify-center items-center">
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={
              <>
                <Home /> <Offers /> <Footer />
              </>
            }
          />

          {/* Shop categories */}
          <Route
            path="/clothing"
            element={<><Shopcategory category="clothing" /> <Footer /></>}
          />
           <Route
            path="/newarr"
            element={<><Shopcategory category="newarr" /> <Footer /></>}
          />
          <Route
            path="/accessories"
            element={<><Shopcategory category="accessories" /><Footer /></>}
          />
          <Route path="/add-product"element={<><AddProduct /></>}></Route>
          <Route path="/beauty" element={<><Shopcategory category="beauty" /><Footer /></>} />
          <Route path="/product/:productid" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth" element={<Authform />} />
        </Routes>

       
      </BrowserRouter>
    </div>
  );
}

export default App;
