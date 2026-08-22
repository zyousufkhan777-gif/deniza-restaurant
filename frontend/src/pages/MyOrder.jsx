import React, { useContext, useEffect, useState } from "react";
import {
  FiPackage,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiMapPin,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../Context/AppContext";

const MyOrder = () => {
  const navigate = useNavigate();

  const { backendUrl, token } = useContext(appContext);

  // =========================
  // States
  // =========================
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState(null);

  // =========================
  // Get My Orders
  // =========================
  const getMyOrders = async () => {
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}api/order/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setOrders(data.userOrders || []);
      } else {
        setOrders([]);

        toast.error(data.message || "Failed to load orders");
      }
    } catch (error) {
      console.error("Get My Orders Error:", error);

      toast.error(error.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Load Orders
  // =========================
  useEffect(() => {
    getMyOrders();
  }, [token]);

  // =========================
  // Cancel Order
  // =========================
  const handleCancelOrder = async (orderId) => {
    try {
      setCancelLoading(orderId);

      const { data } = await axios.put(
        `${backendUrl}api/order/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        toast.success("Order cancelled successfully");

        // Update order inside UI
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  status: "cancelled",
                }
              : order,
          ),
        );
      } else {
        toast.error(data.message || "Failed to cancel order");
      }
    } catch (error) {
      console.error("Cancel Order Error:", error);

      toast.error(error.response?.data?.message || "Failed to cancel order");
    } finally {
      setCancelLoading(null);
    }
  };

  // =========================
  // Format Date
  // =========================
  const formatDate = (date) => {
    if (!date) return "Unknown date";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // =========================
  // Status
  // =========================
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return {
          className: "text-green-600",
          icon: <FiCheckCircle />,
        };

      case "cancelled":
      case "canceled":
        return {
          className: "text-red-500",
          icon: <FiXCircle />,
        };

      case "preparing":
      case "processing":
      case "confirmed":
        return {
          className: "text-orange-500",
          icon: <FiClock />,
        };

      default:
        return {
          className: "text-gray-500",
          icon: <FiClock />,
        };
    }
  };

  // =========================
  // Loading
  // =========================
  if (loading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
        </div>
      </section>
    );
  }

  // =========================
  // Empty Orders
  // =========================
  if (!orders.length) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
        <div
          data-aos="fade-up"
          className="rounded-3xl bg-white p-10 text-center shadow-lg"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
            <FiPackage className="text-3xl" />
          </div>

          <h2 className="mt-5 text-2xl font-bold">No Orders Yet</h2>

          <p className="mt-2 text-gray-500">
            You haven't placed any orders yet.
          </p>

          <button
            type="button"
            onClick={() => navigate("/foods")}
            className="mt-6 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Browse Foods
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
      {/* =========================
          Header
      ========================= */}
      <div data-aos="fade-up" className="mb-8">
        <p className="font-semibold text-orange-500">My Account</p>

        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">My Orders</h1>

        <p className="mt-2 text-gray-500">
          Track and manage your recent orders.
        </p>
      </div>

      {/* =========================
          Orders
      ========================= */}
      <div className="space-y-5">
        {orders.map((order, index) => {
          const status = getStatusStyle(order.status);

          return (
            <div
              key={order._id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-2xl bg-white p-5 shadow-md transition-shadow hover:shadow-lg sm:p-6"
            >
              {/* =========================
                  Top
              ========================= */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                    <FiPackage className="text-2xl" />
                  </div>

                  <div>
                    <h2 className="font-bold">Order #{order._id?.slice(-6)}</h2>

                    <p className="text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Status */}
                <div
                  className={`flex items-center gap-2 text-sm font-semibold ${status.className}`}
                >
                  {status.icon}

                  <span className="capitalize">
                    {order.status || "pending"}
                  </span>
                </div>
              </div>

              {/* =========================
                  Items
              ========================= */}
              <div className="mt-5 border-t border-gray-100 pt-5">
                <p className="mb-3 text-sm text-gray-500">Items</p>

                <div className="space-y-3">
                  {order.items?.map((item, itemIndex) => {
                    const food = item.food || {};

                    return (
                      <div
                        key={item._id || itemIndex}
                        className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {food.name || item.name || "Food"}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity || 1}
                          </p>
                        </div>

                        <p className="shrink-0 font-semibold text-gray-700">
                          $
                          {(
                            Number(item.price || 0) * Number(item.quantity || 1)
                          ).toFixed(2)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* =========================
                  Address
              ========================= */}
              {order.deliveryAddress && (
                <div className="mt-5 border-t border-gray-100 pt-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-orange-500">
                      <FiMapPin />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">Delivery Address</p>

                      <p className="mt-1 text-sm text-gray-500">
                        {order.deliveryAddress.street},{" "}
                        {order.deliveryAddress.city},{" "}
                        {order.deliveryAddress.state}{" "}
                        {order.deliveryAddress.zipCode}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* =========================
                  Bottom
              ========================= */}
              <div className="mt-5 flex flex-col gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-500">Payment</p>

                  <p className="mt-1 font-semibold capitalize">
                    {order.paymentMethod || "Not specified"}
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="text-sm text-gray-500">Total</p>

                  <p className="text-xl font-bold text-orange-500">
                    ${Number(order.totalAmount || 0).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* =========================
                  Cancel Button
              ========================= */}
              {order.status?.toLowerCase() === "pending" && (
                <div className="mt-5 border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    disabled={cancelLoading === order._id}
                    onClick={() => handleCancelOrder(order._id)}
                    className="w-full rounded-xl border border-red-200 px-4 py-3 font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    {cancelLoading === order._id
                      ? "Cancelling..."
                      : "Cancel Order"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default MyOrder;
