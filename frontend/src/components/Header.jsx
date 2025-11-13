// src/components/Header.jsx
import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <header className="relative bg-green-100 py-10 text-center">
      <h2 className="text-3xl font-bold text-green-800">Your Digital Pantry</h2>
      <p className="text-gray-700 mt-2">Share. Order. Savor.</p>
      <div className="mt-6 flex justify-center space-x-6">
        <img src={assets.add_icon} alt="add" className="w-8 h-8" />
        <img src={assets.basket_icon} alt="basket" className="w-8 h-8" />
        <img src={assets.order_icon} alt="order" className="w-8 h-8" />
      </div>
    </header>
  );
};

export default Header;
