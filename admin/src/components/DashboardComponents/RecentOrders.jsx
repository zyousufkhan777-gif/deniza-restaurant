import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useNavigate } from "react-router-dom";

const RecentOrders = () => {
  const { handleOrders, orders } = useContext(AdminContext);

  const navigate = useNavigate()

  useEffect(() => {
    handleOrders();
  }, []);

  return (
    <section className="w-full py-20">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>

            <p className="text-sm md:text-base text-gray-500 mt-2">
              Latest orders from customers
            </p>
          </div>

          <button onClick={() => navigate("/admin-panel/orders")} className="text-orange-500 hover:text-orange-600 underline cursor-pointer">
            View All
          </button>
        </div>

        {/* Orders */}
        <div className="space-y-5">
          {orders.length === 0 ? (
            <div className="h-40 flex items-center justify-center">
              <p className="text-gray-500">No orders found.</p>
            </div>
          ) : (
            orders.slice(0, 6).map((order) => (
              <div
                key={order._id}
                className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
              >
                {/* Customer */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="font-semibold text-gray-800">
                      {order.user?.name || "Unknown User"}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                      Order #{order._id?.slice(-6)}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">
                      R$ {order.totalAmount}
                    </p>

                    <p className="text-xs text-gray-500">
                      {order.items?.length || 0} items
                    </p>
                  </div>
                </div>

                {/* Foods */}
                <div className="space-y-3">
                  {order.items?.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4 border-b border-gray-100 pb-3 last:border-0"
                    >
                      {/* Image */}
                      <img
                        className="w-12 h-12 rounded-lg object-cover"
                        src={item.food?.image}
                        alt={item.food?.name || "Food"}
                      />

                      {/* Food Info */}
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800">
                          {item.food?.name || "Unknown Food"}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      {/* Price */}
                      <p className="font-medium text-gray-700">
                        R$ {item.price}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order Info */}
                <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-gray-200">
                  {/* Total */}
                  <div>
                    <p className="text-xs text-gray-500">Total</p>

                    <p className="font-semibold text-gray-800 mt-1">
                      R$ {order.totalAmount}
                    </p>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-xs text-gray-500">Status</p>

                    <p className="font-semibold text-orange-500 mt-1 capitalize">
                      {order.status}
                    </p>
                  </div>

                  {/* Payment */}
                  <div>
                    <p className="text-xs text-gray-500">Payment</p>

                    <p className="font-semibold text-green-500 mt-1 capitalize">
                      {order.paymentStatus}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default RecentOrders;
