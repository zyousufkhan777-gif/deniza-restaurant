import React, { useContext, useState } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate('')

  const { atoken, setaToken, backendUrl } = useContext(AdminContext);



  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(backendUrl + "api/admin/login", {
        email,
        password,
      });

      if (data.success) {
        setaToken(data.token);

        localStorage.setItem("atoken", data.token);

        toast.success("Admin Login Successful");
        navigate('/admin-panel')
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dineza</h1>

          <p className="text-orange-500 mt-2">Admin Panel</p>
        </div>

        <form onSubmit={onSubmitHandler} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter admin Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-500 mb-2">Password</label>

            <input
              type="password"
              placeholder="Enter admin password"
              className="w-full border border-gray-300 outline-none py-3 px-4 rounded-lg focus:border-black"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            className="w-full bg-orange-500 text-white py-3 cursor-pointer rounded-lg font-medium hover:bg-gray-800 transition"
            type="submit"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Dineza Admin Dashboard
        </p>
      </div>
    </div>
  );
};

export default Login;
