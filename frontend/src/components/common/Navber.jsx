import React, { useContext, useState } from "react";

import Logo from "../../assets/Logo.png";
import upload_area from "../../assets/upload_area.png";

import { IoMdClose } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
import { AiOutlineMenu } from "react-icons/ai";

import { appContext } from "../../Context/AppContext";

import Cart from "./Cart";
import Search from "./Search";

const Navber = () => {
  // =========================
  // Context
  // =========================
  const { token, setToken, userData, cartCount } = useContext(appContext);

  // =========================
  // States
  // =========================
  const [mobilemenu, setMobilemenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [cart, setCart] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const navigate = useNavigate();

  // =========================
  // Navigation Style
  // =========================
  const navLinkStyle = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-orange-500 border-b-2 border-orange-500 font-bold"
        : "hover:text-orange-500"
    }`;

  // =========================
  // Logout
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("token");

    setToken("");

    setProfileMenu(false);
    setMobilemenu(false);
    setCart(false);

    navigate("/login");
    window.scrollTo(0, 0);
  };

  // =========================
  // Login
  // =========================
  const handleLogin = () => {
    setProfileMenu(false);
    setMobilemenu(false);

    navigate("/login");
    window.scrollTo(0, 0);
  };

  // =========================
  // Close Mobile Menu
  // =========================
  const closeMobileMenu = () => {
    setMobilemenu(false);
  };

  // =========================
  // Logo Click
  // =========================
  const handleLogoClick = () => {
    navigate("/");
    closeMobileMenu();
  };

  return (
    <>
      {/* =========================
          Navbar
      ========================= */}
      <nav className="relative z-40 flex items-center justify-between bg-gray-900 px-4 py-3 text-white sm:px-6">
        {/* =========================
            Logo
        ========================= */}
        <div>
          <img
            onClick={handleLogoClick}
            className="w-32 cursor-pointer sm:w-40"
            src={Logo}
            alt="Dineza"
          />
        </div>

        {/* =========================
            Desktop Navigation
        ========================= */}
        <div className="hidden items-center gap-8 md:flex lg:gap-14">
          <NavLink className={navLinkStyle} to="/">
            Home
          </NavLink>

          <NavLink className={navLinkStyle} to="/menu">
            Menu
          </NavLink>

          <NavLink className={navLinkStyle} to="/about">
            About
          </NavLink>

          <NavLink className={navLinkStyle} to="/contact">
            Contact
          </NavLink>
        </div>

        {/* =========================
            Right Side
        ========================= */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Search */}
          <button
            type="button"
            onClick={() => setSearch(true)}
            className="cursor-pointer"
            aria-label="Search"
          >
            <CiSearch className="text-2xl transition hover:text-orange-500 sm:text-3xl" />
          </button>

          {/* =========================
              Cart
          ========================= */}
          <button
            type="button"
            onClick={() => setCart((prev) => !prev)}
            className="relative cursor-pointer"
            aria-label="Shopping Cart"
          >
            <FiShoppingCart className="text-2xl transition hover:text-orange-500 sm:text-3xl" />

            {/* Cart Count */}
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* =========================
              Authentication
          ========================= */}
          {token ? (
            <div className="relative">
              {/* Profile Image */}
              <button
                type="button"
                onClick={() => setProfileMenu((prev) => !prev)}
                className="cursor-pointer"
                aria-label="Profile Menu"
              >
                <img
                  className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11"
                  src={userData?.profileImage || upload_area}
                  alt="Profile"
                />
              </button>

              {/* Profile Dropdown */}
              {profileMenu && (
                <div className="absolute right-0 top-14 flex min-w-36 flex-col gap-3 rounded-xl bg-white p-4 text-gray-900 shadow-lg">
                  <NavLink
                    to="/profile"
                    onClick={() => setProfileMenu(false)}
                    className="transition hover:text-orange-500"
                  >
                    Profile
                  </NavLink>

                  <NavLink
                    to="/my-order"
                    onClick={() => setProfileMenu(false)}
                    className="transition hover:text-orange-500"
                  >
                    My Orders
                  </NavLink>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="cursor-pointer text-left transition hover:text-orange-500"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Login */
            <button
              type="button"
              onClick={handleLogin}
              className="cursor-pointer rounded-3xl bg-orange-600 px-4 py-2 transition hover:bg-orange-700 sm:px-5"
            >
              Login
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobilemenu(true)}
            className="cursor-pointer md:hidden"
            aria-label="Open Menu"
          >
            <AiOutlineMenu className="text-2xl" />
          </button>
        </div>

        {/* =========================
            Mobile Menu
        ========================= */}
        <div
          className={`fixed inset-0 z-50 transform bg-gray-900 text-white transition-transform duration-300 ease-in-out md:hidden ${
            mobilemenu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-6 py-4">
            <img
              onClick={handleLogoClick}
              className="w-36 cursor-pointer"
              src={Logo}
              alt="Dineza"
            />

            <button
              type="button"
              onClick={closeMobileMenu}
              className="cursor-pointer"
              aria-label="Close Menu"
            >
              <IoMdClose className="text-3xl transition hover:text-orange-500" />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="mt-16 flex flex-col items-center gap-8 text-xl">
            <NavLink onClick={closeMobileMenu} className={navLinkStyle} to="/">
              Home
            </NavLink>

            <NavLink
              onClick={closeMobileMenu}
              className={navLinkStyle}
              to="/menu"
            >
              Menu
            </NavLink>

            <NavLink
              onClick={closeMobileMenu}
              className={navLinkStyle}
              to="/about"
            >
              About
            </NavLink>

            <NavLink
              onClick={closeMobileMenu}
              className={navLinkStyle}
              to="/contact"
            >
              Contact
            </NavLink>

            {/* Mobile Authentication */}
            {token ? (
              <>
                <NavLink
                  onClick={closeMobileMenu}
                  className={navLinkStyle}
                  to="/profile"
                >
                  Profile
                </NavLink>

                <NavLink
                  onClick={closeMobileMenu}
                  className={navLinkStyle}
                  to="/my-order"
                >
                  My Orders
                </NavLink>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="cursor-pointer text-red-400 transition hover:text-red-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                className="cursor-pointer rounded-3xl bg-orange-600 px-8 py-3 transition hover:bg-orange-700"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* =========================
          Cart
      ========================= */}
      <Cart cart={cart} setCart={setCart} />

      {/* =========================
          Search
      ========================= */}
      <Search search={search} setSearch={setSearch} />
    </>
  );
};

export default Navber;
