import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AdminContext } from "../context/AdminContext";

const ViewUser = () => {
  const { backendUrl, atoken } = useContext(AdminContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // Get User
  // =========================
  const getUser = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}api/admin/users/${id}`, {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        setUser(data.user);
      } else {
        toast.error(data.message || "User not found");
        navigate("/admin-panel/users");
      }
    } catch (error) {
      console.error("Get User Error:", error);

      toast.error(error.response?.data?.message || "Failed to get user");

      navigate("/admin-panel/users");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Load User
  // =========================
  useEffect(() => {
    if (atoken && id) {
      getUser();
    }
  }, [atoken, id]);

  // =========================
  // Format Date
  // =========================
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // =========================
  // Loading
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-sm px-8 py-6">
          <p className="text-gray-500 font-medium">Loading user...</p>
        </div>
      </div>
    );
  }

  // =========================
  // User Not Found
  // =========================
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
          <div className="text-5xl mb-4">👤</div>

          <h2 className="text-xl font-bold text-gray-800">User not found</h2>

          <button
            onClick={() => navigate("/admin-panel/users")}
            className="mt-5 bg-black text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="mb-7">
          <button
            onClick={() => navigate("/admin-panel/users")}
            className="text-sm text-gray-500 hover:text-black transition mb-3"
          >
            ← Back to Users
          </button>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            User Details
          </h1>

          <p className="text-gray-500 mt-1">View user account information</p>
        </div>

        {/* ================= PROFILE ================= */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 text-3xl font-bold shrink-0">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            {/* Name */}
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-gray-800 break-words">
                {user.name || "Unknown User"}
              </h2>

              <p className="text-gray-500 mt-1 break-all">
                {user.email || "No email"}
              </p>

              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                Registered User
              </span>
            </div>
          </div>
        </div>

        {/* ================= USER INFORMATION ================= */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="px-6 md:px-8 py-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">
              Personal Information
            </h2>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Name */}
            <div>
              <p className="text-sm text-gray-400 mb-1">Full Name</p>

              <p className="font-medium text-gray-800 break-words">
                {user.name || "N/A"}
              </p>
            </div>

            {/* Email */}
            <div>
              <p className="text-sm text-gray-400 mb-1">Email Address</p>

              <p className="font-medium text-gray-800 break-all">
                {user.email || "N/A"}
              </p>
            </div>

            {/* Phone */}
            <div>
              <p className="text-sm text-gray-400 mb-1">Phone Number</p>

              <p className="font-medium text-gray-800">{user.phone || "N/A"}</p>
            </div>

            {/* Joined */}
            <div>
              <p className="text-sm text-gray-400 mb-1">Joined Date</p>

              <p className="font-medium text-gray-800">
                {formatDate(user.createdAt)}
              </p>
            </div>

            {/* User ID */}
            <div className="md:col-span-2">
              <p className="text-sm text-gray-400 mb-1">User ID</p>

              <p className="font-mono text-sm text-gray-600 break-all">
                {user._id || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* ================= ACCOUNT INFORMATION ================= */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="px-6 md:px-8 py-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">
              Account Information
            </h2>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-sm text-gray-400">Account Status</p>

              <p className="text-green-600 font-bold mt-2">Active</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-sm text-gray-400">Member Since</p>

              <p className="text-gray-800 font-bold mt-2">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* ================= ACTIONS ================= */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate("/admin-panel/users")}
            className="flex-1 border border-gray-300 bg-white text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            ← Back to Users
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewUser;
