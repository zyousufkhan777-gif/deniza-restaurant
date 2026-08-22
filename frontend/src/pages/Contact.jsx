import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../Context/AppContext";

const Contact = () => {
  const { backendUrl } = useContext(appContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // Handle Change
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Handle Submit
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${backendUrl}api/contact/create`,
        formData,
      );

      if (data.success) {
        toast.success(data.message || "Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Contact Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
        {/* =========================
            Text
        ========================= */}
        <div data-aos="fade-right">
          <p className="font-semibold text-orange-500">Get In Touch</p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl lg:text-5xl">
            We'd Love To
            <span className="block text-orange-500">Hear From You</span>
          </h2>

          <p className="mt-5 max-w-lg leading-7 text-gray-500">
            Have a question, suggestion, or just want to say hello? Send us a
            message and our team will get back to you.
          </p>
        </div>

        {/* =========================
            Form
        ========================= */}
        <form
          onSubmit={handleSubmit}
          data-aos="fade-left"
          className="
            space-y-5
            rounded-3xl
            bg-white
            p-6
            shadow-lg
            sm:p-8
          "
        >
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              disabled={loading}
              className="
                w-full
                rounded-xl
                border
                border-gray-200
                px-4
                py-3
                outline-none
                transition-colors
                focus:border-orange-500
                disabled:cursor-not-allowed
                disabled:bg-gray-100
              "
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              disabled={loading}
              className="
                w-full
                rounded-xl
                border
                border-gray-200
                px-4
                py-3
                outline-none
                transition-colors
                focus:border-orange-500
                disabled:cursor-not-allowed
                disabled:bg-gray-100
              "
            />
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Subject
            </label>

            <input
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
              required
              disabled={loading}
              className="
                w-full
                rounded-xl
                border
                border-gray-200
                px-4
                py-3
                outline-none
                transition-colors
                focus:border-orange-500
                disabled:cursor-not-allowed
                disabled:bg-gray-100
              "
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows={5}
              required
              disabled={loading}
              className="
                w-full
                resize-none
                rounded-xl
                border
                border-gray-200
                px-4
                py-3
                outline-none
                transition-colors
                focus:border-orange-500
                disabled:cursor-not-allowed
                disabled:bg-gray-100
              "
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              cursor-pointer
              rounded-xl
              bg-orange-500
              py-3
              font-semibold
              text-white
              transition-all
              duration-300
              hover:bg-orange-600
              hover:shadow-lg
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
