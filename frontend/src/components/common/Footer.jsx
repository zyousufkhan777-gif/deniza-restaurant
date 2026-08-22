import React from "react";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo / About */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500">Dineza</h2>

          <p className="text-gray-400 mt-4 leading-7">
            Delicious food, fast delivery, and a great experience right at your
            doorstep.
          </p>

          {/* Social Media */}
          <div className="flex gap-4 mt-5">
            <FaInstagram className="text-xl cursor-pointer hover:text-orange-500" />
            <FaFacebookF className="text-xl cursor-pointer hover:text-orange-500" />
            <FaTwitter className="text-xl cursor-pointer hover:text-orange-500" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <NavLink to="/" className="hover:text-orange-500">
              Home
            </NavLink>

            <NavLink to="/menu" className="hover:text-orange-500">
              Menu
            </NavLink>

            <NavLink to="/about" className="hover:text-orange-500">
              About
            </NavLink>

            <NavLink to="/contact" className="hover:text-orange-500">
              Contact
            </NavLink>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-bold mb-4">Categories</h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <p className="hover:text-orange-500 cursor-pointer">Burgers</p>

            <p className="hover:text-orange-500 cursor-pointer">Pizza</p>

            <p className="hover:text-orange-500 cursor-pointer">Chicken</p>

            <p className="hover:text-orange-500 cursor-pointer">Drinks</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold mb-4">Contact Us</h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <p>📍 São Paulo, Brazil</p>
            <p>📞 +55 11 99999-9999</p>
            <p>✉️ contact@dineza.com</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-gray-500">
          © {new Date().getFullYear()} Dineza. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
