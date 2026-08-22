import React, { useContext, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { toast } from "react-toastify";
import { appContext } from "../Context/AppContext";

const Register = () => {
  const navigate = useNavigate();

  const { backendUrl, setToken } = useContext(appContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // =========================
  // Register User
  // =========================
  const handleRegister = async (e) => {
    e.preventDefault();

 
    try {
      setLoading(true);

      const { data } = await axios.post(`${backendUrl}api/user/register`, {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (data.success) {
        // Check token
        if (!data.token) {
          toast.error("Account created but token was not received");
          return;
        }

        console.log(data.token)

        // Save token
        localStorage.setItem("token", data.token);

        // Update Context
        setToken(data.token);

        toast.success(data.message || "Account created successfully");

        // Clear form
        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        // Go Home
        navigate("/");
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Register Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div
        data-aos="fade-up"
        className="w-full max-w-md bg-white rounded-3xl shadow-lg p-6 sm:p-8"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-orange-500 font-semibold">Join Dineza</p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-1">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Create your account and start ordering delicious food.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Full Name
            </label>

            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                disabled={loading}
                autoComplete="name"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  py-3
                  pl-11 pr-4
                  outline-none
                  focus:border-orange-500
                  transition-colors
                  disabled:bg-gray-100
                  disabled:cursor-not-allowed
                "
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>

            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={loading}
                autoComplete="email"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  py-3
                  pl-11 pr-4
                  outline-none
                  focus:border-orange-500
                  transition-colors
                  disabled:bg-gray-100
                  disabled:cursor-not-allowed
                "
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                disabled={loading}
                autoComplete="new-password"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  py-3
                  pl-11 pr-4
                  outline-none
                  focus:border-orange-500
                  transition-colors
                  disabled:bg-gray-100
                  disabled:cursor-not-allowed
                "
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Confirm Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                disabled={loading}
                autoComplete="new-password"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  py-3
                  pl-11 pr-4
                  outline-none
                  focus:border-orange-500
                  transition-colors
                  disabled:bg-gray-100
                  disabled:cursor-not-allowed
                "
              />
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-orange-500
              hover:bg-orange-600
              text-white
              py-3
              rounded-xl
              font-semibold
              transition-colors
              cursor-pointer
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Login */}
        <p className="text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-500 font-semibold hover:text-orange-600"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
