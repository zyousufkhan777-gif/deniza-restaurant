import axios from "axios";
import { createContext, useState } from "react";

export const AdminContext = createContext();

const AdminContextProvider = ({ children }) => {
  // =========================
  // Token
  // =========================
  const [atoken, setaToken] = useState(localStorage.getItem("atoken") || "");

  // =========================
  // Data States
  // =========================
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);

  // =========================
  // Loading States
  // =========================
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);
  const [contactsLoading, setContactsLoading] = useState(false);

  // =========================
  // Backend URL
  // =========================
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // =========================
  // Get All Orders
  // =========================
  const handleOrders = async () => {
    try {
      setOrdersLoading(true);

      const { data } = await axios.get(`${backendUrl}api/admin/orders`, {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } else {
        console.log(data.message || "Failed to get orders");
      }
    } catch (error) {
      console.error("Get Orders Error:", error);
    } finally {
      setOrdersLoading(false);
    }
  };

  // =========================
  // Get All Users
  // =========================
  const handleUsers = async () => {
    try {
      setUsersLoading(true);

      const { data } = await axios.get(`${backendUrl}api/admin/users`, {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        setUsers(Array.isArray(data.users) ? data.users : []);
      } else {
        console.log(data.message || "Failed to get users");
      }
    } catch (error) {
      console.error("Get Users Error:", error);
    } finally {
      setUsersLoading(false);
    }
  };

  // =========================
  // Get All Contacts
  // =========================
  const handleContacts = async () => {
    try {
      setContactsLoading(true);

      const { data } = await axios.get(`${backendUrl}api/admin/contacts`, {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        setContacts(Array.isArray(data.contacts) ? data.contacts : []);
      } else {
        console.log(data.message || "Failed to get contacts");
      }
    } catch (error) {
      console.error("Get Contacts Error:", error);
    } finally {
      setContactsLoading(false);
    }
  };

  // =========================
  // Context Value
  // =========================
  const value = {
    // Token
    atoken,
    setaToken,

    // Backend
    backendUrl,

    // Orders
    orders,
    setOrders,
    handleOrders,
    ordersLoading,

    // Users
    users,
    setUsers,
    handleUsers,
    usersLoading,

    // Contacts
    contacts,
    setContacts,
    handleContacts,
    contactsLoading,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};

export default AdminContextProvider;
