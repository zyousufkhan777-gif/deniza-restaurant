import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AdminContext } from "../context/AdminContext";

const ViewContact = () => {
  const { backendUrl, atoken } = useContext(AdminContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // =========================
  // Get Contact By ID
  // =========================
  const getContact = async () => {
    try {
      setFetching(true);

      const { data } = await axios.get(
        `${backendUrl}api/admin/contacts/${id}`,
        {
          headers: {
            Authorization: `Bearer ${atoken}`,
          },
        },
      );

      if (data.success) {
        setContact(data.contact);
      } else {
        toast.error(data.message || "Contact not found");
        navigate("/admin-panel/contacts");
      }
    } catch (error) {
      console.error("Get Contact Error:", error);

      toast.error(error.response?.data?.message || "Failed to get contact");

      navigate("/admin-panel/contacts");
    } finally {
      setFetching(false);
    }
  };

  // =========================
  // Load Contact
  // =========================
  useEffect(() => {
    if (atoken && id) {
      getContact();
    }
  }, [atoken, id]);

  // =========================
  // Delete Contact
  // =========================
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?",
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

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

        navigate("/admin-panel/contacts");
      } else {
        toast.error(data.message || "Failed to delete contact");
      }
    } catch (error) {
      console.error("Delete Contact Error:", error);

      toast.error(error.response?.data?.message || "Failed to delete contact");
    } finally {
      setDeleting(false);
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
  // Loading
  // =========================
  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm px-8 py-6">
          <p className="text-gray-500 font-medium">Loading contact...</p>
        </div>
      </div>
    );
  }

  // =========================
  // Contact Not Found
  // =========================
  if (!contact) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
          <div className="text-5xl mb-4">✉️</div>

          <h2 className="text-xl font-bold text-gray-800">Contact not found</h2>

          <button
            onClick={() => navigate("/admin-panel/contacts")}
            className="mt-5 bg-black text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Back to Contacts
          </button>
        </div>
      </div>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="min-w-0">
            <button
              onClick={() => navigate("/admin-panel/contacts")}
              className="text-sm text-gray-500 hover:text-black transition mb-2"
            >
              ← Back to Contacts
            </button>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Contact Details
            </h1>

            <p className="text-gray-500 mt-1">View customer message</p>
          </div>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="w-full sm:w-auto bg-red-500 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {deleting ? "Deleting..." : "Delete Contact"}
          </button>
        </div>

        {/* ================= CONTACT INFO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
          {/* Person */}
          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
            <h2 className="font-bold text-gray-800 text-lg mb-5">
              Contact Information
            </h2>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gray-900 text-white flex items-center justify-center text-xl font-bold shrink-0">
                {contact.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-gray-800 truncate">
                  {contact.name || "Unknown"}
                </h3>

                <p className="text-sm text-gray-500">Customer</p>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs text-gray-400 mb-1">Name</p>

                <p className="font-medium text-gray-800 break-words">
                  {contact.name || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Email</p>

                <p className="text-gray-800 break-all">
                  {contact.email || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Phone</p>

                <p className="text-gray-800">{contact.phone || "N/A"}</p>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-5 md:p-6">
            <h2 className="font-bold text-gray-800 text-lg mb-5">Message</h2>

            <div className="bg-gray-50 rounded-xl p-5 min-h-[180px]">
              <p className="text-gray-700 leading-7 whitespace-pre-wrap break-words">
                {contact.message || "No message available."}
              </p>
            </div>
          </div>
        </div>

        {/* ================= DETAILS ================= */}
        <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-5">Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <p className="text-xs text-gray-400 mb-1">Contact ID</p>

              <p className="text-sm text-gray-800 font-medium break-all">
                {contact._id || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-1">Created</p>

              <p className="text-sm text-gray-800">
                {formatDate(contact.createdAt || contact.date)}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-1">Status</p>

              <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                Contact Message
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewContact;
