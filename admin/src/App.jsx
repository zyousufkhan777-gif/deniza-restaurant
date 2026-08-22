import React, { useContext } from "react";
import { ToastContainer } from "react-toastify";
import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import AdminLayout from "./pages/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Foods from "./pages/Foods";
import AddFood from "./pages/AddFood";
import EditFood from "./pages/EditFood";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import Contacts from "./pages/Contacts";

import { AdminContext } from "./context/AdminContext";
import ViewOrder from "./pages/ViewOrder";
import ViewUser from './pages/ViewUser'
import ViewContact from "./pages/ViewContact";
const App = () => {
  const { atoken } = useContext(AdminContext);

  return (
    <>
      <ToastContainer />

      {!atoken ? (
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      ) : (
        <Routes>
          {/* Root */}
          <Route path="/" element={<Navigate to="/admin-panel" replace />} />

          {/* Admin Panel */}
          <Route path="/admin-panel" element={<AdminLayout />}>
            {/* Dashboard */}
            <Route index element={<Dashboard />} />

            {/* Foods */}
            <Route path="foods" element={<Foods />} />
            <Route path="foods/add" element={<AddFood />} />
            <Route path="foods/edit/:id" element={<EditFood />} />

            {/* Orders */}
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<ViewOrder />}/>
            {/* Users */}
            <Route path="users" element={<Users />} />
            <Route path="users/:id" element={<ViewUser />}/>

            {/* Contacts */}
            <Route path="contacts" element={<Contacts />} />
            <Route path="contacts/:id" element={<ViewContact />}/>
          </Route>
        </Routes>
      )}
    </>
  );
};

export default App;
