import React from 'react'

function Footer() {
  return (
   <footer className="bg-pink-100 text-gray-800 py-12 mt-20">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

    {/* <!-- Logo & About --> */}
    <div>
      <h2 className="text-2xl font-bold text-pink-600">Beauticart</h2>
      <p className="mt-3 text-sm">
        Where Beauty Meets Fashion ✨ 
        Your one-stop shop for dresses, accessories, skincare, and more.
      </p>
    </div>

    {/* <!-- Quick Links --> */}
    <div>
      <h3 className="text-lg font-semibold text-pink-600 mb-3">Quick Links</h3>
      <ul className="space-y-2">
        <li><a href="#" className="hover:text-pink-600 transition">Home</a></li>
        <li><a href="#" className="hover:text-pink-600 transition">Shop</a></li>
        <li><a href="#" className="hover:text-pink-600 transition">Categories</a></li>
        <li><a href="#" className="hover:text-pink-600 transition">Contact</a></li>
      </ul>
    </div>


    <div>
      <h3 className="text-lg font-semibold text-pink-600 mb-3">Customer Service</h3>
      <ul className="space-y-2">
        <li><a href="#" className="hover:text-pink-600 transition">FAQ</a></li>
        <li><a href="#" className="hover:text-pink-600 transition">Shipping & Returns</a></li>
        <li><a href="#" className="hover:text-pink-600 transition">Privacy Policy</a></li>
        <li><a href="#" className="hover:text-pink-600 transition">Terms & Conditions</a></li>
      </ul>
    </div>


    <div>
      <h3 className="text-lg font-semibold text-pink-600 mb-3">Follow Us</h3>
      <div className="flex space-x-4 text-xl">
        <a href="#" className="hover:text-pink-600 transition">🌐</a>
        <a href="#" className="hover:text-pink-600 transition">📘</a>
        <a href="#" className="hover:text-pink-600 transition">📷</a>
        <a href="#" className="hover:text-pink-600 transition">🐦</a>
      </div>
    </div>
  </div>


  <div className="mt-10 border-t border-pink-200 pt-6 text-center text-sm text-gray-600">
    © 2025 <span className="text-pink-600 font-semibold">Beauticart</span>. All rights reserved.
  </div>
</footer>

  )
}

export default Footer