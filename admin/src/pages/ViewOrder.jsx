import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AdminContext } from "../context/AdminContext";

const ViewOrder = () => {
  const { backendUrl, atoken } = useContext(AdminContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [fetching, setFetching] = useState(true);
  const [updating, setUpdating] = useState(false);

  // =========================
  // Get Order By ID
  // =========================
  const getOrder = async () => {
    try {
      setFetching(true);

      const { data } = await axios.get(`${backendUrl}api/admin/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        setOrder(data.order);
        setStatus(data.order?.status || "Pending");
      } else {
        toast.error(data.message || "Order not found");
        navigate("/admin-panel/orders");
      }
    } catch (error) {
      console.error("Get Order Error:", error);

      toast.error(error.response?.data?.message || "Failed to get order");

      navigate("/admin-panel/orders");
    } finally {
      setFetching(false);
    }
  };

  // =========================
  // Load Order
  // =========================
  useEffect(() => {
    if (atoken && id) {
      getOrder();
    }
  }, [atoken, id]);

  // =========================
  // Update Status
  // =========================
  const handleStatusUpdate = async () => {
    if (!status) {
      toast.error("Please select a status");
      return;
    }

    if (status === order?.status) {
      toast.info(`Status is already ${status}`);
      return;
    }

    try {
      setUpdating(true);

      const { data } = await axios.put(
        `${backendUrl}api/admin/orders/${id}/status`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${atoken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message || "Order status updated");

        setOrder((prev) => ({
          ...prev,
          status,
        }));
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Update Status Error:", error);

      toast.error(
        error.response?.data?.message || "Failed to update order status",
      );
    } finally {
      setUpdating(false);
    }
  };

  // =========================
  // Format Date
  // =========================
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =========================
  // Status Style
  // =========================
  const getStatusStyle = (orderStatus) => {
    switch (orderStatus?.toLowerCase()) {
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
  // Item Helpers
  // =========================
  const getItemImage = (item) => {
    return item.image || item.food?.image || item.foodId?.image || "";
  };

  const getItemName = (item) => {
    return item.name || item.food?.name || item.foodId?.name || "Food";
  };

  const getItemPrice = (item) => {
    return Number(item.price || item.food?.price || item.foodId?.price || 0);
  };

  // =========================
  // Loading
  // =========================
  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm px-8 py-6 text-center">
          <p className="text-gray-500 font-medium">Loading order...</p>
        </div>
      </div>
    );
  }

  // =========================
  // Order Not Found
  // =========================
  if (!order) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
          <div className="text-5xl mb-4">📦</div>

          <h2 className="text-xl font-bold text-gray-800">Order not found</h2>

          <button
            onClick={() => navigate("/admin-panel/orders")}
            className="mt-5 bg-black text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  // =========================
  // Order Data
  // =========================
  const items = Array.isArray(order.items) ? order.items : [];

  const totalItems = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  const totalAmount = Number(
    order.amount || order.totalAmount || order.total || 0,
  );

  const address = order.address || order.shippingAddress;

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="min-w-0">
            <button
              onClick={() => navigate("/admin-panel/orders")}
              className="text-sm text-gray-500 hover:text-black transition mb-2"
            >
              ← Back to Orders
            </button>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Order Details
            </h1>

            <p className="text-gray-500 mt-1 break-all">
              Order #{order._id?.slice(-8)}
            </p>
          </div>

          <span
            className={`self-start lg:self-auto px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${getStatusStyle(
              order.status,
            )}`}
          >
            {order.status || "Unknown"}
          </span>
        </div>

        {/* ================================================= */}
        {/* TOP INFORMATION */}
        {/* ================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5 mb-6">
          {/* Customer */}
          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
            <h2 className="font-bold text-gray-800 mb-4">Customer</h2>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-gray-400 mb-1">Name</p>

                <p className="font-medium text-gray-800 break-words">
                  {order.user?.name || order.userName || "Unknown"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Email</p>

                <p className="text-gray-800 break-all">
                  {order.user?.email || order.email || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Phone</p>

                <p className="text-gray-800">
                  {order.user?.phone || order.phone || "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Order Information */}
          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
            <h2 className="font-bold text-gray-800 mb-4">Order Information</h2>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-gray-400 mb-1">Order ID</p>

                <p className="font-medium text-gray-800 break-all">
                  {order._id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Items</p>

                <p className="text-gray-800">{totalItems}</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Date</p>

                <p className="text-gray-800">
                  {formatDate(order.createdAt || order.date)}
                </p>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
            <h2 className="font-bold text-gray-800 mb-4">Payment</h2>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-gray-400 mb-1">Method</p>

                <p className="text-gray-800 font-medium">
                  {order.paymentMethod || order.payment?.method || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Payment Status</p>

                <p
                  className={`font-semibold ${
                    (
                      order.paymentStatus ||
                      order.payment?.status ||
                      ""
                    ).toLowerCase() === "paid"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {order.paymentStatus || order.payment?.status || "Pending"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Total</p>

                <p className="font-bold text-gray-900 text-lg">
                  ${totalAmount.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* ADDRESS */}
        {/* ================================================= */}
        {address && (
          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6 mb-6">
            <h2 className="font-bold text-gray-800 mb-4">Delivery Address</h2>

            <div className="text-gray-600 text-sm leading-6 break-words">
              {typeof address === "string" ? (
                <p>{address}</p>
              ) : (
                <>
                  <p>{address?.street || address?.address || ""}</p>

                  <p>
                    {address?.city || ""}
                    {address?.state ? `, ${address.state}` : ""}
                  </p>

                  <p>{address?.zipCode || address?.postalCode || ""}</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* ORDER ITEMS */}
        {/* ================================================= */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="px-5 md:px-6 py-5 border-b border-gray-100">
            <h2 className="font-bold text-gray-800 text-lg">Ordered Items</h2>
          </div>

          {items.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {items.map((item, index) => {
                const image = getItemImage(item);

                const name = getItemName(item);

                const price = getItemPrice(item);

                const quantity = Number(item.quantity || 1);

                return (
                  <div
                    key={item._id || item.foodId?._id || index}
                    className="p-5 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    {/* Image */}
                    {image ? (
                      <img
                        src={image}
                        alt={name}
                        className="w-full sm:w-20 h-40 sm:h-20 rounded-xl object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-full sm:w-20 h-40 sm:h-20 rounded-xl bg-gray-100 flex items-center justify-center text-3xl shrink-0">
                        🍔
                      </div>
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 break-words">
                        {name}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        ${price.toFixed(2)} × {quantity}
                      </p>
                    </div>

                    {/* Total */}
                    <div className="font-bold text-gray-800">
                      ${(price * quantity).toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-10 text-center text-gray-500">
              No items found in this order.
            </div>
          )}

          {/* Total */}
          <div className="border-t border-gray-200 px-5 md:px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <span className="font-semibold text-gray-600">Total Amount</span>

            <span className="text-2xl font-bold text-gray-900">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* ================================================= */}
        {/* STATUS UPDATE */}
        {/* ================================================= */}
        <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">
            Update Order Status
          </h2>

          <div className="flex flex-col lg:flex-row gap-3">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={updating}
              className="w-full lg:flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition bg-white"
            >
              <option value="Pending">Pending</option>

              <option value="Processing">Processing</option>

              <option value="Completed">Completed</option>

              <option value="Delivered">Delivered</option>

              <option value="Cancelled">Cancelled</option>
            </select>

            <button
              onClick={handleStatusUpdate}
              disabled={updating}
              className="w-full lg:w-auto bg-black text-white px-7 py-3 rounded-xl font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updating ? "Updating..." : "Update Status"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewOrder;
