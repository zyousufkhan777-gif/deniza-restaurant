import React, { useContext } from "react";
import { CiMenuFries } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/Logo.png";
import { AdminContext } from "../context/AdminContext";

const Navbar = ({ setOpen }) => {
  const { setaToken } = useContext(AdminContext);
  const navigate = useNavigate();

  // =========================
  // Logout
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("atoken");
    setaToken("");

    navigate("/");
  };

  return (
    <header className="w-full bg-gray-900 text-white shadow-md">
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="min-h-[72px] flex items-center justify-between gap-4">
          {/* ================= LEFT ================= */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-800 transition"
              aria-label="Open menu"
            >
              <CiMenuFries className="text-2xl" />
            </button>

            {/* Logo */}
            <img
              src={Logo}
              alt="Dineza"
              className="w-28 sm:w-32 md:w-36 h-auto object-contain"
            />
          </div>

          {/* ================= RIGHT ================= */}
          <div className="flex items-center gap-3 sm:gap-5 md:gap-7">
            {/* Admin Info */}
            <div className="hidden sm:block text-right">
              <h1 className="font-bold text-sm sm:text-base">Administrator</h1>

              <p className="text-gray-300 text-xs sm:text-sm mt-0.5">
                Manage Platform
              </p>
            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-xl text-sm sm:text-base font-semibold whitespace-nowrap transition-all duration-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
