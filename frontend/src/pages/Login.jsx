import React, { useContext, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import { toast } from "react-toastify";
import { appContext } from "../Context/AppContext";

const Login = () => {
  const navigate = useNavigate();

  const { backendUrl, setToken } = useContext(appContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // =========================
  // Login User
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();

    // Validation
    if (!email.trim() || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(`${backendUrl}api/user/login`, {
        email: email.trim(),
        password,
      });

      if (data.success) {
        // Get token from backend
        const userToken = data.token;

        if (!userToken) {
          toast.error("Login successful but token was not received");
          return;
        }

        // Save token
        localStorage.setItem("token", userToken);

        // Update Context
        setToken(userToken);

        toast.success(data.message || "Login successful");

        // Go Home
        navigate("/");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login Error:", error);

      toast.error(error.response?.data?.message || "Invalid email or password");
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
        {/* ================= HEADER ================= */}
        <div className="text-center mb-8">
          <p className="text-orange-500 font-semibold">Welcome Back</p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-1">
            Login to Dineza
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue ordering your favorite food.
          </p>
        </div>

        {/* ================= FORM ================= */}
        <form onSubmit={handleLogin} className="space-y-5">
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
                placeholder="Enter your password"
                disabled={loading}
                autoComplete="current-password"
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

          {/* Login Button */}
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
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* ================= REGISTER ================= */}
        <p className="text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-orange-500 font-semibold hover:text-orange-600"
          >
            Register
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
