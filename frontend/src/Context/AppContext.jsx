import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const appContext = createContext();

const AppContextProvider = ({ children }) => {
  // =========================
  // Token
  // =========================
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // =========================
  // User
  // =========================
  const [userData, setUserData] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  // =========================
  // Foods
  // =========================
  const [foods, setFoods] = useState([]);
  const [foodsLoading, setFoodsLoading] = useState(false);

  // =========================
  // Cart
  // =========================
  const [cartCount, setCartCount] = useState(0);

  // =========================
  // Backend URL
  // =========================
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // =========================
  // Get Profile
  // =========================
  const getProfile = async () => {
    if (!token) return;

    try {
      setProfileLoading(true);

      const { data } = await axios.get(`${backendUrl}api/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setUserData(data.userData);
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log("Get Profile Error:", error);
    } finally {
      setProfileLoading(false);
    }
  };

  // =========================
  // Get All Foods
  // =========================
  const getFoods = async () => {
    try {
      setFoodsLoading(true);

      const { data } = await axios.get(`${backendUrl}api/food/get-allFoods`);

      if (data.success) {
        setFoods(data.foods || []);
      } else {
        setFoods([]);
        console.log(data.message);
      }
    } catch (error) {
      console.log("Get Foods Error:", error);
      setFoods([]);
    } finally {
      setFoodsLoading(false);
    }
  };

  // =========================
  // Get Cart Count
  // =========================
  const getCartCount = async () => {
    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const { data } = await axios.get(`${backendUrl}api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        const items = data.cart?.items || [];

        const count = items.reduce(
          (sum, item) => sum + Number(item.quantity || 0),
          0,
        );

        setCartCount(count);
      } else {
        setCartCount(0);
      }
    } catch (error) {
      console.log("Get Cart Count Error:", error);
      setCartCount(0);
    }
  };

  // =========================
  // Token Changed
  // =========================
  useEffect(() => {
    if (token) {
      getProfile();
      getCartCount();
    } else {
      setUserData(null);
      setCartCount(0);
    }
  }, [token]);

  // =========================
  // Get Foods On App Start
  // =========================
  useEffect(() => {
    getFoods();
  }, []);

  // =========================
  // Context Value
  // =========================
  const value = {
    // Token
    token,
    setToken,

    // Backend
    backendUrl,

    // User
    userData,
    setUserData,
    getProfile,
    profileLoading,

    // Foods
    foods,
    setFoods,
    getFoods,
    foodsLoading,
    setFoodsLoading, 

    // Cart
    cartCount,
    setCartCount,
    getCartCount,
  };

  return <appContext.Provider value={value}>{children}</appContext.Provider>;
};

export default AppContextProvider;
