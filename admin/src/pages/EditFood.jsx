import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AdminContext } from "../context/AdminContext";

const EditFood = () => {
  const { backendUrl, atoken } = useContext(AdminContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // =========================
  // Get Food
  // =========================
  const getFood = async () => {
    try {
      setFetching(true);

      const { data } = await axios.get(`${backendUrl}api/admin/all-foods`, {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (!data.success) {
        toast.error(data.message || "Failed to get foods");
        return;
      }

      const food = data.foods?.find((item) => item._id === id);

      if (!food) {
        toast.error("Food not found");
        navigate("/admin-panel/foods");
        return;
      }

      setFormData({
        name: food.name || "",
        description: food.description || "",
        category: food.category || "",
        price: food.price ?? "",
      });

      setCurrentImage(food.image || "");
    } catch (error) {
      console.error("Get Food Error:", error);

      toast.error(error.response?.data?.message || "Failed to get food");
    } finally {
      setFetching(false);
    }
  };

  // =========================
  // Get Food When Page Loads
  // =========================
  useEffect(() => {
    if (atoken && id) {
      getFood();
    }
  }, [atoken, id]);

  // =========================
  // Handle Input
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Handle Image
  // =========================
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Optional validation
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      return;
    }

    setImage(file);
  };

  // =========================
  // Update Food
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      formData.price === ""
    ) {
      toast.error("Please fill all fields");
      return;
    }

    if (Number(formData.price) < 0) {
      toast.error("Price cannot be negative");
      return;
    }

    try {
      setLoading(true);

      const form = new FormData();

      form.append("name", formData.name.trim());
      form.append("description", formData.description.trim());
      form.append("category", formData.category);
      form.append("price", formData.price);

      // Image is optional
      if (image) {
        form.append("image", image);
      }

      // IMPORTANT:
      // Backend update route should be PUT
      const { data } = await axios.post(
        `${backendUrl}api/admin/foods/${id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${atoken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message || "Food updated successfully");

        navigate("/admin-panel/foods");
      } else {
        toast.error(data.message || "Failed to update food");
      }
    } catch (error) {
      console.error("Update Food Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Loading
  // =========================
  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-sm px-8 py-6">
          <p className="text-gray-500 font-medium">Loading food...</p>
        </div>
      </div>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 p-5 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Edit Food
          </h1>

          <p className="text-gray-500 mt-1">Update food information</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
        >
          {/* ================= IMAGE ================= */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Food Image
            </label>

            <label htmlFor="food-image" className="block cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-5 text-center hover:border-gray-500 transition">
                {image ? (
                  <img
                    src={URL.createObjectURL(image)}
                    alt="New food"
                    className="w-full max-h-64 object-cover rounded-lg"
                  />
                ) : currentImage ? (
                  <img
                    src={currentImage}
                    alt={formData.name}
                    className="w-full max-h-64 object-cover rounded-lg"
                  />
                ) : (
                  <div className="py-8">
                    <div className="text-4xl mb-2">📷</div>

                    <p className="font-medium text-gray-700">
                      Choose food image
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      PNG, JPG or JPEG
                    </p>
                  </div>
                )}
              </div>
            </label>

            <input
              id="food-image"
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleImageChange}
              className="hidden"
            />

            <p className="text-xs text-gray-400 mt-2">
              Leave the image unchanged if you don't want to replace it.
            </p>
          </div>

          {/* ================= NAME ================= */}
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Food Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Classic Burger"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition"
            />
          </div>

          {/* ================= DESCRIPTION ================= */}
          <div className="mb-5">
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="A delicious classic burger..."
              rows="5"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition resize-none"
            />
          </div>

          {/* ================= CATEGORY + PRICE ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Category
              </label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition bg-white"
              >
                <option value="">Select category</option>

                <option value="Burgers">Burgers</option>

                <option value="Pizza">Pizza</option>

                <option value="Chicken">Chicken</option>

                <option value="Pasta">Pasta</option>

                <option value="Drinks">Drinks</option>

                <option value="Desserts">Desserts</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Price
              </label>

              <input
                id="price"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="12.99"
                min="0"
                step="0.01"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-black transition"
              />
            </div>
          </div>

          {/* ================= BUTTONS ================= */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin-panel/foods")}
              disabled={loading}
              className="flex-1 border border-gray-300 text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Updating..." : "Update Food"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditFood;
