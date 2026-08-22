import React, { useContext, useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Aos from "aos";
import "aos/dist/aos.css";

import { appContext } from "./Context/AppContext";

import Navber from "./components/common/Navber";
import Footer from "./components/common/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import MyOrder from "./pages/MyOrder";
import FoodDetails from "./pages/FoodDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";

const App = () => {
  // =========================
  // Get Token From Context
  // =========================
  const { token } = useContext(appContext);

  // =========================
  // AOS
  // =========================
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Toast */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        pauseOnHover
        theme="light"
      />

      {/* Navbar */}
      <Navber />

      <main className="flex-1">
        <Routes>
          {/* =========================
              Public Pages
          ========================= */}

          <Route path="/" element={<Home />} />

          <Route path="/menu" element={<Menu />} />

          <Route path="/menu/:category" element={<Menu />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/food/:foodId" element={<FoodDetails />} />

          {/* =========================
              Login
          ========================= */}

          <Route
            path="/login"
            element={token ? <Navigate to="/" replace /> : <Login />}
          />

          {/* =========================
              Register
          ========================= */}

          <Route
            path="/register"
            element={token ? <Navigate to="/" replace /> : <Register />}
          />

          {/* =========================
              Protected: Profile
          ========================= */}

          <Route
            path="/profile"
            element={token ? <Profile /> : <Navigate to="/login" replace />}
          />

          {/* =========================
              Protected: My Orders
          ========================= */}

          <Route
            path="/my-order"
            element={token ? <MyOrder /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/checkout"
            element={token ? <Checkout /> : <Navigate to="/login" replace />}
          />

          {/* =========================
              Unknown Route
          ========================= */}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
