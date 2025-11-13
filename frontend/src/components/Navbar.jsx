import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { useAuth } from "../context/AuthContext.jsx";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "/" },
    { name: "Recipes", to: "/add-recipe" },
    { name: "Profile", to: "/profile" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={assets.logo} alt="Pantry Logo" className="w-8 h-8" />
          <span className="text-green-600 font-bold text-xl">Pantry</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 text-gray-700">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  clsx("hover:text-green-600", {
                    "text-green-600 font-semibold": isActive,
                  })
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}

          {user ? (
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Sign Out
            </button>
          ) : (
            <Link
              to="/signin"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Sign In
            </Link>
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col items-center bg-green-50 text-gray-800 pb-4">
          {navItems.map((item) => (
            <li key={item.name} className="py-2">
              <NavLink
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  clsx("hover:text-green-700", {
                    "text-green-700 font-semibold": isActive,
                  })
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
          {user ? (
            <button
              onClick={() => {
                logout();
                setOpen(false);
              }}
              className="px-4 py-2 mt-2 bg-red-500 text-white rounded-md"
            >
              Sign Out
            </button>
          ) : (
            <Link
              to="/signin"
              onClick={() => setOpen(false)}
              className="px-4 py-2 mt-2 bg-green-600 text-white rounded-md"
            >
              Sign In
            </Link>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
