import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AdminContext } from "../context/AdminContext";

const Contacts = () => {
  const { backendUrl, atoken, contacts, handleContacts } =
    useContext(AdminContext);

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // =========================
  // Get Contacts
  // =========================
  useEffect(() => {
    if (atoken) {
      handleContacts();
    }
  }, [atoken]);

  // =========================
  // Filter Contacts
  // =========================
  const filteredContacts = useMemo(() => {
    if (!Array.isArray(contacts)) return [];

    const searchValue = search.toLowerCase().trim();

    if (!searchValue) {
      return contacts;
    }

    return contacts.filter((contact) => {
      const name = contact.name?.toLowerCase() || "";

      const email = contact.email?.toLowerCase() || "";

      const subject = contact.subject?.toLowerCase() || "";

      const message = contact.message?.toLowerCase() || "";

      return (
        name.includes(searchValue) ||
        email.includes(searchValue) ||
        subject.includes(searchValue) ||
        message.includes(searchValue)
      );
    });
  }, [contacts, search]);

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
  // Delete Contact
  // =========================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const { data } = await axios.post(
        `${backendUrl}api/admin/contacts/${id}`,{},
        {
          headers: {
            Authorization: `Bearer ${atoken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message || "Contact deleted successfully");

        // Refresh contacts
        await handleContacts();
      } else {
        toast.error(data.message || "Failed to delete contact");
      }
    } catch (error) {
      console.error("Delete Contact Error:", error);

      toast.error(error.response?.data?.message || "Failed to delete contact");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Contacts
            </h1>

            <p className="text-gray-500 mt-1 text-sm md:text-base">
              Manage messages from your customers
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full xl:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts..."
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
            <p className="text-sm text-gray-500">Total Contacts</p>

            <h2 className="text-2xl font-bold text-gray-800 mt-2">
              {Array.isArray(contacts) ? contacts.length : 0}
            </h2>
          </div>

          {/* Showing */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <p className="text-sm text-gray-500">Showing</p>

            <h2 className="text-2xl font-bold text-gray-800 mt-2">
              {filteredContacts.length}
            </h2>
          </div>

          {/* Search */}
          <div className="bg-white rounded-2xl shadow-sm p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-sm text-gray-500">Current Search</p>

            <h2 className="text-lg font-bold text-gray-800 mt-2 truncate">
              {search || "All Contacts"}
            </h2>
          </div>
        </div>

        {/* ================================================= */}
        {/* DESKTOP TABLE */}
        {/* ================================================= */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-6 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
            <div>Contact</div>
            <div>Email</div>
            <div>Subject</div>
            <div>Message</div>
            <div>Date</div>
            <div>Action</div>
          </div>

          {/* Contacts */}
          {filteredContacts.length > 0 ? (
            filteredContacts.map((contact) => (
              <div
                key={contact._id}
                className="grid grid-cols-6 gap-4 px-6 py-5 border-b border-gray-100 hover:bg-gray-50 transition items-center"
              >
                {/* Contact */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold shrink-0">
                    {contact.name?.charAt(0)?.toUpperCase() || "C"}
                  </div>

                  <p className="font-semibold text-gray-800 truncate">
                    {contact.name || "Unknown"}
                  </p>
                </div>

                {/* Email */}
                <div className="min-w-0">
                  <p className="text-gray-600 truncate">
                    {contact.email || "N/A"}
                  </p>
                </div>

                {/* Subject */}
                <div className="min-w-0">
                  <p className="text-gray-700 font-medium truncate">
                    {contact.subject || "No subject"}
                  </p>
                </div>

                {/* Message */}
                <div className="min-w-0">
                  <p className="text-gray-500 text-sm truncate">
                    {contact.message || "No message"}
                  </p>
                </div>

                {/* Date */}
                <div>
                  <p className="text-gray-600 text-sm">
                    {formatDate(contact.createdAt)}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      navigate(`/admin-panel/contacts/${contact._id}`)
                    }
                    className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleDelete(contact._id)}
                    disabled={deletingId === contact._id}
                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition disabled:opacity-50"
                  >
                    {deletingId === contact._id ? "..." : "Delete"}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <EmptyContacts />
          )}
        </div>

        {/* ================================================= */}
        {/* MOBILE + TABLET */}
        {/* ================================================= */}
        <div className="lg:hidden">
          {filteredContacts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredContacts.map((contact) => (
                <div
                  key={contact._id}
                  className="bg-white rounded-2xl shadow-sm p-5"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-lg shrink-0">
                      {contact.name?.charAt(0)?.toUpperCase() || "C"}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-800 truncate">
                        {contact.name || "Unknown"}
                      </h3>

                      <p className="text-xs text-gray-400 truncate">
                        {contact.email || "No email"}
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-3 border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Subject</p>

                      <p className="font-medium text-gray-800">
                        {contact.subject || "No subject"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 mb-1">Message</p>

                      <p className="text-sm text-gray-600 line-clamp-3">
                        {contact.message || "No message"}
                      </p>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-gray-400">Date</span>

                      <span className="text-sm text-gray-700">
                        {formatDate(contact.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 mt-5">
                    <button
                      onClick={() =>
                        navigate(`/admin-panel/contacts/${contact._id}`)
                      }
                      className="flex-1 bg-black text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
                    >
                      View
                    </button>

                    <button
                      onClick={() => handleDelete(contact._id)}
                      disabled={deletingId === contact._id}
                      className="px-5 bg-red-50 text-red-600 py-3 rounded-xl text-sm font-semibold hover:bg-red-100 transition disabled:opacity-50"
                    >
                      {deletingId === contact._id ? "..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm">
              <EmptyContacts />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =========================
// Empty Component
// =========================
const EmptyContacts = () => {
  return (
    <div className="py-16 px-5 text-center">
      <div className="text-5xl mb-4">✉️</div>

      <h3 className="text-lg font-semibold text-gray-800">No contacts found</h3>

      <p className="text-gray-500 text-sm mt-1">
        There are no contact messages to show.
      </p>
    </div>
  );
};

export default Contacts;
