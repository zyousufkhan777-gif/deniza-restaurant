import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminContext } from "../context/AdminContext";

const Orders = () => {
  const { orders, handleOrders, ordersLoading } = useContext(AdminContext);

  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState("All");

  // =========================
  // Get Orders
  // =========================
  useEffect(() => {
    if (ordersLoading === false) {
      handleOrders();
    }
  }, []);

  // =========================
  // Filter Orders
  // =========================
  const filteredOrders = useMemo(() => {
    if (!Array.isArray(orders)) return [];

    if (statusFilter === "All") {
      return orders;
    }

    return orders.filter(
      (order) => order.status?.toLowerCase() === statusFilter.toLowerCase(),
    );
  }, [orders, statusFilter]);

  // =========================
  // Status Style
  // =========================
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "processing":
        return "bg-blue-100 text-blue-700";

      case "completed":
        return "bg-green-100 text-green-700";

      case "delivered":
        return "bg-emerald-100 text-emerald-700";

      case "cancelled":
      case "canceled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =========================
  // Format Date
  // =========================
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // =========================
  // Get Total Items
  // =========================
  const getTotalItems = (order) => {
    if (!Array.isArray(order.items)) return 0;

    return order.items.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0,
    );
  };

  // =========================
  // Get Order Total
  // =========================
  const getOrderTotal = (order) => {
    return Number(
      order.amount || order.totalAmount || order.total || 0,
    ).toFixed(2);
  };

  // =========================
  // Loading
  // =========================
  if (ordersLoading) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <p className="text-gray-500">Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Orders
            </h1>

            <p className="text-gray-500 mt-1 text-sm md:text-base">
              Manage and track customer orders
            </p>
          </div>

          {/* Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full xl:w-52 bg-white border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition"
          >
            <option value="All">All Orders</option>

            <option value="Pending">Pending</option>

            <option value="Processing">Processing</option>

            <option value="Completed">Completed</option>

            <option value="Delivered">Delivered</option>

            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {/* Total */}
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-gray-500">Total Orders</p>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mt-2">
              {Array.isArray(orders) ? orders.length : 0}
            </h2>
          </div>

          {/* Pending */}
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-gray-500">Pending</p>

            <h2 className="text-xl sm:text-2xl font-bold text-yellow-600 mt-2">
              {Array.isArray(orders)
                ? orders.filter(
                    (order) => order.status?.toLowerCase() === "pending",
                  ).length
                : 0}
            </h2>
          </div>

          {/* Processing */}
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-gray-500">Processing</p>

            <h2 className="text-xl sm:text-2xl font-bold text-blue-600 mt-2">
              {Array.isArray(orders)
                ? orders.filter(
                    (order) => order.status?.toLowerCase() === "processing",
                  ).length
                : 0}
            </h2>
          </div>

          {/* Completed */}
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-gray-500">Completed</p>

            <h2 className="text-xl sm:text-2xl font-bold text-green-600 mt-2">
              {Array.isArray(orders)
                ? orders.filter(
                    (order) =>
                      order.status?.toLowerCase() === "completed" ||
                      order.status?.toLowerCase() === "delivered",
                  ).length
                : 0}
            </h2>
          </div>
        </div>

        {/* ================================================= */}
        {/* DESKTOP TABLE */}
        {/* ================================================= */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-7 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
            <div>Order ID</div>
            <div>Customer</div>
            <div>Items</div>
            <div>Total</div>
            <div>Date</div>
            <div>Status</div>
            <div>Action</div>
          </div>

          {/* Orders */}
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order._id}
                className="grid grid-cols-7 gap-4 px-6 py-5 border-b border-gray-100 hover:bg-gray-50 transition items-center"
              >
                {/* Order ID */}
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800">
                    #{order._id?.slice(-6)}
                  </p>
                </div>

                {/* Customer */}
                <div className="min-w-0">
                  <p className="font-medium text-gray-800 truncate">
                    {order.user?.name || order.userName || "Unknown"}
                  </p>

                  {order.user?.email && (
                    <p className="text-xs text-gray-400 truncate">
                      {order.user.email}
                    </p>
                  )}
                </div>

                {/* Items */}
                <div>
                  <p className="text-gray-700">{getTotalItems(order)} items</p>
                </div>

                {/* Total */}
                <div>
                  <p className="font-semibold text-gray-800">
                    ${getOrderTotal(order)}
                  </p>
                </div>

                {/* Date */}
                <div>
                  <p className="text-gray-600 text-sm">
                    {formatDate(order.createdAt || order.date)}
                  </p>
                </div>

                {/* Status */}
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                      order.status,
                    )}`}
                  >
                    {order.status || "Unknown"}
                  </span>
                </div>

                {/* Action */}
                <div>
                  <button
                    onClick={() => navigate(`/admin-panel/orders/${order._id}`)}
                    className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                  >
                    View
                  </button>
                </div>
              </div>
            ))
          ) : (
            <EmptyOrders />
          )}
        </div>

        {/* ================================================= */}
        {/* MOBILE + TABLET */}
        {/* ================================================= */}
        <div className="lg:hidden">
          {filteredOrders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredOrders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl shadow-sm p-5"
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="min-w-0">
                      <p className="text-xs text-gray-400 mb-1">Order ID</p>

                      <h3 className="font-bold text-gray-800">
                        #{order._id?.slice(-6)}
                      </h3>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(
                        order.status,
                      )}`}
                    >
                      {order.status || "Unknown"}
                    </span>
                  </div>

                  {/* Customer */}
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-400 mb-1">Customer</p>

                    <p className="font-semibold text-gray-800">
                      {order.user?.name || order.userName || "Unknown"}
                    </p>

                    {order.user?.email && (
                      <p className="text-xs text-gray-400 mt-1 truncate">
                        {order.user.email}
                      </p>
                    )}
                  </div>

                  {/* Info */}
                  <div className="grid grid-cols-2 gap-4 mt-5">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-400">Items</p>

                      <p className="font-semibold text-gray-800 mt-1">
                        {getTotalItems(order)}
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-400">Total</p>

                      <p className="font-semibold text-gray-800 mt-1">
                        ${getOrderTotal(order)}
                      </p>
                    </div>
                  </div>

                  {/* Date */}
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-sm text-gray-400">Date</span>

                    <span className="text-sm text-gray-700">
                      {formatDate(order.createdAt || order.date)}
                    </span>
                  </div>

                  {/* View Button */}
                  <button
                    onClick={() => navigate(`/admin-panel/orders/${order._id}`)}
                    className="w-full mt-5 bg-black text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
                  >
                    View Order
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm">
              <EmptyOrders />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =========================
// Empty Orders
// =========================
const EmptyOrders = () => {
  return (
    <div className="py-16 px-5 text-center">
      <div className="text-5xl mb-4">📦</div>

      <h3 className="text-lg font-semibold text-gray-800">No orders found</h3>

      <p className="text-gray-500 text-sm mt-1">
        There are no orders for this filter.
      </p>
    </div>
  );
};

export default Orders;
