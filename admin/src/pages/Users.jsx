import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminContext } from "../context/AdminContext";

const Users = () => {
  const { users, handleUsers } = useContext(AdminContext);

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  // =========================
  // Get Users
  // =========================
  useEffect(() => {
    handleUsers();
  }, []);

  // =========================
  // Filter Users
  // =========================
  const filteredUsers = useMemo(() => {
    if (!Array.isArray(users)) return [];

    const searchValue = search.toLowerCase().trim();

    if (!searchValue) return users;

    return users.filter((user) => {
      const name = user.name?.toLowerCase() || "";
      const email = user.email?.toLowerCase() || "";
      const phone = user.phone?.toLowerCase() || "";

      return (
        name.includes(searchValue) ||
        email.includes(searchValue) ||
        phone.includes(searchValue)
      );
    });
  }, [users, search]);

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

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Users
            </h1>

            <p className="text-gray-500 mt-1 text-sm md:text-base">
              Manage registered users
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full xl:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 pr-11 outline-none focus:border-black transition"
            />

            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {/* Total */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">Total Users</p>

            <h2 className="text-2xl font-bold text-gray-800 mt-2">
              {Array.isArray(users) ? users.length : 0}
            </h2>
          </div>

          {/* Showing */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">Showing</p>

            <h2 className="text-2xl font-bold text-gray-800 mt-2">
              {filteredUsers.length}
            </h2>
          </div>

          {/* Search */}
          <div className="bg-white rounded-2xl shadow-sm p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-sm text-gray-500">Current Search</p>

            <h2 className="text-lg font-bold text-gray-800 mt-2 truncate">
              {search || "All Users"}
            </h2>
          </div>
        </div>

        {/* ================================================= */}
        {/* DESKTOP TABLE */}
        {/* ================================================= */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-6 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
            <div>User</div>
            <div>Email</div>
            <div>Phone</div>
            <div>Joined</div>
            <div>ID</div>
            <div>Action</div>
          </div>

          {/* Users */}
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div
                key={user._id}
                className="grid grid-cols-6 gap-4 px-6 py-5 border-b border-gray-100 hover:bg-gray-50 transition items-center"
              >
                {/* User */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold shrink-0">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <p className="font-semibold text-gray-800 truncate">
                    {user.name || "Unknown"}
                  </p>
                </div>

                {/* Email */}
                <div className="min-w-0">
                  <p className="text-gray-600 truncate">
                    {user.email || "N/A"}
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <p className="text-gray-600">{user.phone || "N/A"}</p>
                </div>

                {/* Joined */}
                <div>
                  <p className="text-gray-600">{formatDate(user.createdAt)}</p>
                </div>

                {/* ID */}
                <div className="min-w-0">
                  <p className="text-xs text-gray-400 truncate">
                    {user._id || "N/A"}
                  </p>
                </div>

                {/* Action */}
                <div>
                  <button
                    onClick={() => navigate(`/admin-panel/users/${user._id}`)}
                    className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                  >
                    View
                  </button>
                </div>
              </div>
            ))
          ) : (
            <EmptyUsers />
          )}
        </div>

        {/* ================================================= */}
        {/* TABLET + MOBILE CARDS */}
        {/* ================================================= */}
        <div className="lg:hidden">
          {filteredUsers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="bg-white rounded-2xl shadow-sm p-5"
                >
                  {/* User Header */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-lg shrink-0">
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-800 truncate">
                          {user.name || "Unknown"}
                        </h3>

                        <p className="text-xs text-gray-400 truncate">
                          {user.email || "No email"}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full shrink-0">
                      User
                    </span>
                  </div>

                  {/* User Info */}
                  <div className="space-y-3 border-t border-gray-100 pt-4">
                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-gray-400">Phone</span>

                      <span className="text-sm font-medium text-gray-700 text-right">
                        {user.phone || "N/A"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-gray-400">Joined</span>

                      <span className="text-sm font-medium text-gray-700 text-right">
                        {formatDate(user.createdAt)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-gray-400">ID</span>

                      <span className="text-xs text-gray-500 text-right truncate max-w-[180px]">
                        {user._id || "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => navigate(`/admin-panel/users/${user._id}`)}
                    className="w-full mt-5 bg-black text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
                  >
                    View User
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm">
              <EmptyUsers />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =========================
// Empty Users Component
// =========================
const EmptyUsers = () => {
  return (
    <div className="py-16 px-5 text-center">
      <div className="text-5xl mb-4">👤</div>

      <h3 className="text-lg font-semibold text-gray-800">No users found</h3>

      <p className="text-gray-500 text-sm mt-1">
        Try searching with another name or email.
      </p>
    </div>
  );
};

export default Users;
