import React, { useContext, useState } from "react";
import axios from "axios";
import { AdminContext } from "../context/AdminContext";
import { toast } from "react-toastify";

const AddFood = () => {
  const { backendUrl, atoken } = useContext(AdminContext);

  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      return toast.error("Please select a food image");
    }

    if (
      !formData.name ||
      !formData.description ||
      !formData.category ||
      !formData.price
    ) {
      return toast.error("Please fill all fields");
    }

    try {
      setLoading(true);

      const form = new FormData();

      form.append("name", formData.name);
      form.append("description", formData.description);
      form.append("category", formData.category);
      form.append("price", formData.price);
      form.append("image", image);

      const { data } = await axios.post(
        backendUrl + "api/admin/createFood",
        form,
        {
          headers: {
            Authorization: `Bearer ${atoken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message);

        setFormData({
          name: "",
          description: "",
          category: "",
          price: "",
        });

        setImage(null);

        // Reset file input
        document.getElementById("food-image").value = "";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Add Food
          </h1>

          <p className="text-gray-500 mt-1">
            Add a new food item to your restaurant menu
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
        >
          {/* Image */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Food Image
            </label>

            <label htmlFor="food-image" className="block cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-gray-500 transition">
                {image ? (
                  <div>
                    <img
                      src={URL.createObjectURL(image)}
                      alt="Food preview"
                      className="w-full max-h-64 object-cover rounded-lg mb-3"
                    />

                    <p className="text-sm text-gray-500">{image.name}</p>
                  </div>
                ) : (
                  <div>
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
              onChange={(e) => setImage(e.target.files[0])}
              className="hidden"
            />
          </div>

          {/* Name */}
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

          {/* Description */}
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

          {/* Category + Price */}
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

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Adding Food..." : "Add Food"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFood;
