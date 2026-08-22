import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import upload_area from "../assets/upload_area.png";
import { appContext } from "../Context/AppContext";

const Profile = () => {
  const navigate = useNavigate();

  // =========================
  // Context
  // =========================
  const { token, backendUrl, userData, getProfile, profileLoading } =
    useContext(appContext);

  // =========================
  // States
  // =========================
  const [isEdit, setIsEdit] = useState(false);

  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(false);

  // =========================
  // Fill Profile Data
  // =========================
  useEffect(() => {
    if (userData) {
      setName(userData.name || "");
      setPhone(userData.phone || "");
      setEmail(userData.email || "");
      setAddress(userData.address || "");

      setPreviewImage(userData.profileImage || upload_area);
    }
  }, [userData]);

  // =========================
  // Image Select
  // =========================
  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);

    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
  };

  // =========================
  // Update Profile
  // =========================
  const handleUpdateProfile = async () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("address", address.trim());

      if (image) {
        formData.append("image", image);
      }

      const { data } = await axios.post(
        `${backendUrl}api/user/update-profile`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message || "Profile updated successfully");

        // دوباره اطلاعات جدید را از Backend بگیر
        await getProfile();

        // عکس انتخاب‌شده موقت دیگر لازم نیست
        setImage(null);

        // حالت Edit را ببند
        setIsEdit(false);
      } else {
        toast.error(data.message || "Failed to update profile");
      }
    } catch (error) {
      console.log("Update Profile Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong while updating profile",
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Loading
  // =========================
  if (profileLoading) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading profile...</p>
      </section>
    );
  }

  // =========================
  // No User
  // =========================
  if (!userData) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500">Please login to view your profile.</p>

        <button
          onClick={() => navigate("/login")}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Login
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
      {/* =========================
          Profile Header
      ========================= */}
      <div
        data-aos="fade-up"
        className="
          bg-gray-900
          text-white
          rounded-3xl
          p-6 sm:p-10
          flex flex-col sm:flex-row
          items-center
          gap-6
        "
      >
        {/* Profile Image */}
        {isEdit ? (
          <label htmlFor="image" className="cursor-pointer">
            <img
              src={previewImage || upload_area}
              alt="Profile"
              className="
                w-28 h-28
                rounded-full
                object-cover
                border-4 border-orange-500
              "
            />

            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImage}
              hidden
            />
          </label>
        ) : (
          <img
            src={previewImage || upload_area}
            alt="Profile"
            className="
              w-28 h-28
              rounded-full
              object-cover
              border-4 border-orange-500
            "
          />
        )}

        {/* Header Information */}
        <div className="text-center sm:text-left">
          <p className="text-orange-500 font-semibold">My Profile</p>

          <h1 className="text-3xl font-bold mt-1">{userData.name}</h1>

          <p className="text-gray-400 mt-2">{userData.email}</p>
        </div>
      </div>

      {/* =========================
          Personal Information
      ========================= */}
      <div
        data-aos="fade-up"
        className="
          bg-white
          rounded-3xl
          shadow-md
          p-6 sm:p-8
          mt-8
        "
      >
        <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Full Name
            </label>

            {isEdit ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-orange-500
                "
              />
            ) : (
              <p className="font-semibold">{userData.name || "Not provided"}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Phone Number
            </label>

            {isEdit ? (
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-orange-500
                "
              />
            ) : (
              <p className="font-semibold">
                {userData.phone || "Not provided"}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Email
            </label>

            {/* Email را تغییر نمی‌دهیم */}
            <p className="font-semibold">{userData.email || "Not provided"}</p>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Address
            </label>

            {isEdit ? (
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                className="
                  w-full
                  border border-gray-200
                  rounded-xl
                  px-4 py-3
                  outline-none
                  focus:border-orange-500
                "
              />
            ) : (
              <p className="font-semibold">
                {userData.address || "Not provided"}
              </p>
            )}
          </div>
        </div>

        {/* =========================
            Buttons
        ========================= */}
        <div className="flex flex-wrap gap-3 mt-8">
          {isEdit ? (
            <>
              {/* Save */}
              <button
                onClick={handleUpdateProfile}
                disabled={loading}
                className="
                  bg-orange-500
                  hover:bg-orange-600
                  disabled:bg-orange-300
                  text-white
                  px-6 py-3
                  rounded-xl
                  font-semibold
                  transition-colors
                  cursor-pointer
                  disabled:cursor-not-allowed
                "
              >
                {loading ? "Saving..." : "Save"}
              </button>

              {/* Cancel */}
              <button
                onClick={() => {
                  setName(userData.name || "");
                  setPhone(userData.phone || "");
                  setAddress(userData.address || "");
                  setImage(null);
                  setPreviewImage(userData.profileImage || upload_area);
                  setIsEdit(false);
                }}
                disabled={loading}
                className="
                  bg-gray-200
                  hover:bg-gray-300
                  text-gray-800
                  px-6 py-3
                  rounded-xl
                  font-semibold
                  transition-colors
                  cursor-pointer
                "
              >
                Cancel
              </button>
            </>
          ) : (
            /* Edit Profile */
            <button
              onClick={() => setIsEdit(true)}
              className="
                bg-orange-500
                hover:bg-orange-600
                text-white
                px-6 py-3
                rounded-xl
                font-semibold
                transition-colors
                cursor-pointer
              "
            >
              Edit Profile
            </button>
          )}

          {/* My Orders */}
          <button
            onClick={() => {
              navigate("/my-order");
              window.scrollTo(0, 0);
            }}
            className="
              bg-orange-500
              hover:bg-orange-600
              text-white
              px-6 py-3
              rounded-xl
              font-semibold
              transition-colors
              cursor-pointer
            "
          >
            My Orders
          </button>
        </div>
      </div>
    </section>
  );
};

export default Profile;
