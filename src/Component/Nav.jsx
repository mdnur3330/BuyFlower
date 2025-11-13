import React from "react";
import { NavLink } from "react-router";


const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-2">
          {/* <img src={} alt="smmsun logo" className="w-10 h-10" /> */}
          <span className="text-2xl font-bold text-blue-600">smmsun</span>
        </div>

        {/* Nav Links */}
        <div className="flex items-center space-x-8 font-medium">
          <NavLink
            to="/signin"
            className={({ isActive }) =>
              isActive ? "text-black" : "text-gray-600 hover:text-black"
            }
          >
            Sign in
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive ? "text-black" : "text-gray-600 hover:text-black"
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-black" : "text-gray-600 hover:text-black"
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) =>
              isActive ? "text-black" : "text-gray-600 hover:text-black"
            }
          >
            Blog
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "text-black" : "text-gray-600 hover:text-black"
            }
          >
            Contact us
          </NavLink>
        </div>

        {/* Sign Up Button */}
        <NavLink
          to="/signup"
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:opacity-90 transition"
        >
          Sign Up
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
