import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink to="/">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        </NavLink>
        <div className="flex gap-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-white font-semibold hover:text-yellow-300 transition ${
                isActive ? "underline" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className="text-white relative hover:text-yellow-300 transition"
          >
            <FaShoppingCart className="text-2xl" />
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
